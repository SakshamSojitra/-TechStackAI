import { Router } from 'express';
import { protect, authorize } from '../middleware/auth.js';
import { dashboard, listReports, listUsers } from '../controllers/adminController.js';

const router = Router();

router.use(protect, authorize('admin'));
router.get('/dashboard', dashboard);
router.get('/users', listUsers);
router.get('/reports', listReports);

export default router;
