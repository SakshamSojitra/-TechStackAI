import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { changePassword, getProfile, removeAccount, updateProfile } from '../controllers/userController.js';

const router = Router();

router.get('/me', protect, getProfile);
router.get('/profile', protect, getProfile);
router.put('/me', protect, updateProfile);
router.put('/profile', protect, updateProfile);
router.put('/me/password', protect, changePassword);
router.delete('/me', protect, removeAccount);

export default router;
