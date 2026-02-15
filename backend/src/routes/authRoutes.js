import express from 'express';
import {
  register,
  login,
  getMe,
  forgotPassword,
  resetPassword,
  updateProfile,
  changePassword,
  getLeaderboard,
  uploadAvatar as uploadAvatarController,
  uploadCoverImage as uploadCoverController,
  deleteAvatar,
  deleteCoverImage,
} from '../controllers/authController.js';
import { protect } from '../middleware/auth.js';
import { uploadAvatar, uploadCover } from '../middleware/upload.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.post('/reset-password', resetPassword);
router.get('/me', protect, getMe);
router.put('/profile', protect, updateProfile);
router.put('/change-password', protect, changePassword);
router.get('/leaderboard', getLeaderboard);

// Image upload routes
router.post('/upload-avatar', protect, uploadAvatar, uploadAvatarController);
router.post('/upload-cover', protect, uploadCover, uploadCoverController);
router.delete('/avatar', protect, deleteAvatar);
router.delete('/cover', protect, deleteCoverImage);

export default router;
