import { asyncHandler } from '../utils/asyncHandler.js';
import { attachSubscription, getPlans, getUserSubscription } from '../models/subscriptionModel.js';
import { createRazorpayOrder } from '../services/paymentService.js';

export const listPlans = asyncHandler(async (_request, response) => {
  const plans = await getPlans();
  response.json({ success: true, plans });
});

export const getSubscription = asyncHandler(async (request, response) => {
  const subscription = await getUserSubscription(request.user.id);
  response.json({ success: true, subscription });
});

export const subscribe = asyncHandler(async (request, response) => {
  const order = await createRazorpayOrder({
    amount: request.body.amount,
    currency: request.body.currency || 'INR',
    receipt: `techstack_${request.user.id}_${Date.now()}`,
  });

  response.json({ success: true, order });
});

export const activateSubscription = asyncHandler(async (request, response) => {
  const subscription = await attachSubscription(request.user.id, request.body.subscriptionId, 'active');
  response.json({ success: true, subscription });
});
