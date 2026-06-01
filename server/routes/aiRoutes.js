import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { generate } from '../controllers/aiController.js';

const router = Router();

router.post('/generate', protect, generate);

export default router;
