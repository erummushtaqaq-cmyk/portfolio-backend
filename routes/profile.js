const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const auth = require('../middleware/auth');

const router = express.Router();

// GET /api/profile
router.get('/', auth, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    res.status(200).json({
      message: 'Profile retrieved successfully',
      profile: user,
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/profile
router.put('/', auth, async (req, res, next) => {
  try {
    const { username, email, password } = req.body;

    const user = await User.findById(req.user.id);

    if (!user) {
      return res.status(404).json({
        message: 'User not found',
      });
    }

    if (username !== undefined) {
      const trimmedUsername = username.trim();

      if (trimmedUsername.length < 3) {
        return res.status(400).json({
          message: 'Username must be at least 3 characters long',
        });
      }

      const existingUsername = await User.findOne({
        username: trimmedUsername,
        _id: { $ne: user._id },
      });

      if (existingUsername) {
        return res.status(409).json({
          message: 'Username is already in use',
        });
      }

      user.username = trimmedUsername;
    }

    if (email !== undefined) {
      const normalizedEmail = email.trim().toLowerCase();
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailRegex.test(normalizedEmail)) {
        return res.status(400).json({
          message: 'Invalid email format',
        });
      }

      const existingEmail = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: user._id },
      });

      if (existingEmail) {
        return res.status(409).json({
          message: 'Email is already in use',
        });
      }

      user.email = normalizedEmail;
    }

    if (password !== undefined) {
      if (password.length < 8) {
        return res.status(400).json({
          message: 'Password must be at least 8 characters long',
        });
      }

      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(password, salt);
    }

    await user.save();

    res.status(200).json({
      message: 'Profile updated successfully',
      profile: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;