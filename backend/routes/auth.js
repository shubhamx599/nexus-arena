const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const auth = require('../middleware/auth');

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
      const randomNum = Math.floor(10000 + Math.random() * 90000);
      const username = `Gamer_${randomNum}`;
      
      user = new User({
        googleId,
        email,
        name,
        username,
        avatarUrl
      });
      await user.save();
    } else {
      // Optional: Update avatar or name if they changed on Google
      user.name = name;
      user.avatarUrl = avatarUrl;
      
      // Handle legacy users who don't have a username yet
      if (!user.username) {
        const randomNum = Math.floor(10000 + Math.random() * 90000);
        user.username = `Gamer_${randomNum}`;
      }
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
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl,
        bio: user.bio,
        socialLinks: user.socialLinks,
        settings: user.settings,
        role: user.role,
        createdAt: user.createdAt
      }
    });

  } catch (error) {
    console.error("Google Auth Error:", error);
    res.status(401).json({ success: false, message: 'Invalid Google Token' });
  }
});

// @route   PUT /api/auth/profile
// @desc    Update user profile (e.g. username)
// @access  Private
router.put('/profile', auth, async (req, res) => {
  const { username, bio, socialLinks, avatarUrl } = req.body;

  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (username) {
      // Check if username is taken by another user
      const existingUser = await User.findOne({ username });
      if (existingUser && existingUser._id.toString() !== user._id.toString()) {
        return res.status(400).json({ success: false, message: 'Username is already taken' });
      }
      user.username = username;
    }

    if (bio !== undefined) {
      user.bio = bio.substring(0, 200);
    }

    if (avatarUrl !== undefined) {
      user.avatarUrl = avatarUrl;
    }

    if (socialLinks) {
      if (socialLinks.instagram !== undefined) user.socialLinks.instagram = socialLinks.instagram;
      if (socialLinks.youtube !== undefined) user.socialLinks.youtube = socialLinks.youtube;
      if (socialLinks.twitter !== undefined) user.socialLinks.twitter = socialLinks.twitter;
      if (socialLinks.facebook !== undefined) user.socialLinks.facebook = socialLinks.facebook;
    }

    await user.save();

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl,
        bio: user.bio,
        socialLinks: user.socialLinks,
        settings: user.settings,
        role: user.role,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error("Profile Update Error:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   POST /api/auth/register
// @desc    Register a user with email and password
// @access  Public
router.post('/register', async (req, res) => {
  const { name, username, email, password } = req.body;

  try {
    let user = await User.findOne({ $or: [{ email }, { username }] });
    if (user) {
      return res.status(400).json({ success: false, message: 'User with this email or username already exists' });
    }

    user = new User({
      name,
      username,
      email,
      password
    });

    const salt = await bcrypt.genSalt(10);
    user.password = await bcrypt.hash(password, salt);

    await user.save();

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret_for_development',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl,
        bio: user.bio,
        socialLinks: user.socialLinks,
        settings: user.settings,
        role: user.role,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   POST /api/auth/login
// @desc    Login a user with email and password
// @access  Public
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (!user || !user.password) {
      return res.status(400).json({ success: false, message: 'Invalid Credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid Credentials' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'fallback_secret_for_development',
      { expiresIn: '7d' }
    );

    res.status(200).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        username: user.username,
        email: user.email,
        avatarUrl: user.avatarUrl,
        bio: user.bio,
        socialLinks: user.socialLinks,
        settings: user.settings,
        role: user.role,
        createdAt: user.createdAt
      }
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;
