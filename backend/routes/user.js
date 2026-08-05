const express = require('express');
const router = express.Router();
const User = require('../models/User');
const auth = require('../middleware/auth');

// @route   GET /api/user/profile/:username
// @desc    Get a user's public profile by username (no auth needed)
// @access  Public
router.get('/profile/:username', async (req, res) => {
  try {
    const user = await User.findOne({ username: req.params.username });
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    // Only return public-safe fields
    const publicData = {
      username: user.username,
      name: user.name,
      avatarUrl: user.avatarUrl,
      bio: user.bio,
      role: user.role,
      createdAt: user.createdAt
    };

    // Only include social links if profile is public
    if (user.settings.publicProfile) {
      publicData.socialLinks = user.socialLinks;
    }

    res.status(200).json({ success: true, user: publicData });
  } catch (error) {
    console.error("Public Profile Error:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   GET /api/user/me
// @desc    Get current user's full data from DB
// @access  Private
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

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
    console.error("Get User Error:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   PUT /api/user/settings
// @desc    Update user settings (notifications, privacy)
// @access  Private
router.put('/settings', auth, async (req, res) => {
  const { emailNotifications, showOnlineStatus, publicProfile } = req.body;

  try {
    const user = await User.findById(req.user.userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    if (emailNotifications !== undefined) user.settings.emailNotifications = emailNotifications;
    if (showOnlineStatus !== undefined) user.settings.showOnlineStatus = showOnlineStatus;
    if (publicProfile !== undefined) user.settings.publicProfile = publicProfile;

    await user.save();

    res.status(200).json({
      success: true,
      settings: user.settings
    });
  } catch (error) {
    console.error("Settings Update Error:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

// @route   DELETE /api/user/me
// @desc    Delete current user's account
// @access  Private
router.delete('/me', auth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user.id);
    res.json({ success: true, message: 'Account deleted successfully' });
  } catch (error) {
    console.error("Delete Account Error:", error);
    res.status(500).json({ success: false, message: 'Server Error' });
  }
});

module.exports = router;
