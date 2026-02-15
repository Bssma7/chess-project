import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { deleteOldImage } from '../middleware/upload.js';

const signToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });

export const register = async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email and password required' });
    }
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ success: false, message: 'Email already registered' });
    }
    const user = await User.create({ name, email, password });
    const token = signToken(user._id);
    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        gems: user.gems,
        level: user.level,
        exp: user.exp,
        wins: user.wins,
        losses: user.losses,
        draws: user.draws,
        avatar: user.avatar,
        coverImage: user.coverImage,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Email and password required' });
    }
    const user = await User.findOne({ email }).select('+password');
    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }
    const token = signToken(user._id);
    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        gems: user.gems,
        level: user.level,
        exp: user.exp,
        wins: user.wins,
        losses: user.losses,
        draws: user.draws,
        avatar: user.avatar,
        coverImage: user.coverImage,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        gems: user.gems,
        level: user.level,
        exp: user.exp,
        wins: user.wins,
        losses: user.losses,
        draws: user.draws,
        avatar: user.avatar,
        coverImage: user.coverImage,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const forgotPassword = async (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: 'Email required' });
  const user = await User.findOne({ email });
  if (!user) {
    return res.json({ success: true, message: 'If email exists, reset link would be sent' });
  }
  res.json({ success: true, message: 'If email exists, reset link would be sent' });
};

export const resetPassword = async (req, res) => {
  const { token, password } = req.body;
  if (!password) return res.status(400).json({ success: false, message: 'Password required' });
  res.json({ success: true, message: 'Password reset not fully implemented; use register/login' });
};

export const updateProfile = async (req, res) => {
  try {
    const { name, email, avatar, coverImage } = req.body;
    const updateData = {};
    if (name) updateData.name = name;
    if (email) {
      const existingUser = await User.findOne({ email, _id: { $ne: req.user._id } });
      if (existingUser) {
        return res.status(400).json({ success: false, message: 'Email already in use' });
      }
      updateData.email = email;
    }
    if (avatar !== undefined) updateData.avatar = avatar;
    if (coverImage !== undefined) updateData.coverImage = coverImage;

    const user = await User.findByIdAndUpdate(req.user._id, updateData, { new: true });
    res.json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        gems: user.gems,
        level: user.level,
        exp: user.exp,
        wins: user.wins,
        losses: user.losses,
        draws: user.draws,
        avatar: user.avatar,
        coverImage: user.coverImage,
        createdAt: user.createdAt,
      },
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const changePassword = async (req, res) => {
  try {
    const { oldPassword, newPassword } = req.body;
    if (!oldPassword || !newPassword) {
      return res.status(400).json({ success: false, message: 'Old and new passwords required' });
    }
    if (newPassword.length < 6) {
      return res.status(400).json({ success: false, message: 'Password must be at least 6 characters' });
    }
    const user = await User.findById(req.user._id).select('+password');
    if (!(await user.comparePassword(oldPassword))) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }
    user.password = newPassword;
    await user.save();
    res.json({ success: true, message: 'Password changed successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const getLeaderboard = async (req, res) => {
  try {
    const { limit = 100, sortBy = 'wins' } = req.query;
    let sortOptions = { wins: -1, level: -1, exp: -1 };
    if (sortBy === 'level') sortOptions = { level: -1, exp: -1, wins: -1 };
    else if (sortBy === 'exp') sortOptions = { exp: -1, level: -1, wins: -1 };

    const users = await User.find()
      .select('name avatar level exp wins losses draws gems createdAt')
      .sort(sortOptions)
      .limit(parseInt(limit));

    const leaderboard = users.map((user, index) => ({
      rank: index + 1,
      id: user._id,
      name: user.name,
      avatar: user.avatar,
      level: user.level,
      exp: user.exp,
      wins: user.wins,
      losses: user.losses,
      draws: user.draws,
      gems: user.gems,
      totalGames: user.wins + user.losses + user.draws,
      winRate: user.wins + user.losses + user.draws > 0
        ? ((user.wins / (user.wins + user.losses + user.draws)) * 100).toFixed(1)
        : 0,
    }));
    res.json({ success: true, leaderboard });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const uploadAvatar = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    const user = await User.findById(req.user._id);
    if (user.avatar) deleteOldImage(user.avatar);
    const avatarPath = '/uploads/avatars/' + req.file.filename;
    user.avatar = avatarPath;
    await user.save();
    res.json({ success: true, avatar: avatarPath, message: 'Avatar uploaded successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const uploadCoverImage = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    const user = await User.findById(req.user._id);
    if (user.coverImage) deleteOldImage(user.coverImage);
    const coverPath = '/uploads/covers/' + req.file.filename;
    user.coverImage = coverPath;
    await user.save();
    res.json({ success: true, coverImage: coverPath, message: 'Cover image uploaded successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteAvatar = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user.avatar) {
      deleteOldImage(user.avatar);
      user.avatar = null;
      await user.save();
    }
    res.json({ success: true, message: 'Avatar deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

export const deleteCoverImage = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (user.coverImage) {
      deleteOldImage(user.coverImage);
      user.coverImage = null;
      await user.save();
    }
    res.json({ success: true, message: 'Cover image deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
