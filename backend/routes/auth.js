const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const User = require('../models/User');

router.post('/google', async (req, res) => {
  const { access_token } = req.body;

  try {
    // 1. Fetch User Info from Google using the access_token
    const googleResponse = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
      headers: {
        Authorization: `Bearer ${access_token}`
      }
    });

    if (!googleResponse.ok) {
      throw new Error('Failed to fetch user info from Google');
    }

    const payload = await googleResponse.json();
    const { sub: googleId, email, name, picture: avatarUrl } = payload;

    // 2. Find or Create User in MongoDB
    let user = await User.findOne({ googleId });

    if (!user) {
      // Create new user if they don't exist
      user = new User({
        googleId,
        email,
        name,
        avatarUrl
      });
      await user.save();
    } else {
      // Optional: Update avatar or name if they changed on Google
      user.name = name;
      user.avatarUrl = avatarUrl;
      await user.save();
    }

    // 3. Generate our own JWT for session management
    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret_for_development',
      { expiresIn: '7d' }
    );

    // 4. Send response to frontend
    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatarUrl: user.avatarUrl,
        role: user.role
      }
    });

  } catch (error) {
    console.error("Google Auth Error:", error);
    res.status(401).json({ success: false, message: 'Invalid Google Token' });
  }
});

module.exports = router;
