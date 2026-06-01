import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { getSettings, updateSettings } from '../controllers/settingsController.js';

const router = Router();

router.get('/', protect, getSettings);
router.put('/', protect, updateSettings);

export default router;
