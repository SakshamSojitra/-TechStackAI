import { Router } from 'express';
import { protect } from '../middleware/auth.js';
import { activateSubscription, getSubscription, listPlans, subscribe } from '../controllers/subscriptionController.js';

const router = Router();

router.get('/plans', listPlans);
router.get('/', listPlans);
router.get('/current', protect, getSubscription);
router.post('/subscribe', protect, subscribe);
router.post('/activate', protect, activateSubscription);

export default router;
