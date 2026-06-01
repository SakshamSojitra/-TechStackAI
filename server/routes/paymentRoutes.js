import { Router } from 'express';
import express from 'express';
import { protect } from '../middleware/auth.js';
import { createOrder, verifyPayment, activateFree, webhook } from '../controllers/paymentController.js';

const router = Router();

router.post('/create-order', protect, createOrder);
router.post('/verify', protect, verifyPayment);
router.post('/activate-free', protect, activateFree);

// Webhook needs raw body for signature verification
router.post(
  '/webhook',
  express.raw({ type: 'application/json' }),
  (request, _response, next) => {
    request.rawBody = request.body;
    request.body = JSON.parse(request.body.toString());
    next();
  },
  webhook
);

export default router;
