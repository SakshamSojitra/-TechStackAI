import { asyncHandler } from '../utils/asyncHandler.js';
import { createRazorpayOrder, verifyRazorpaySignature, verifyWebhookSignature } from '../services/paymentService.js';
import { activatePlanAfterPayment, activateFreePlan, updatePaymentStatus } from '../models/paymentModel.js';

const PLANS = {
  premium: { amount: 1900, label: 'Premium Plan' },
  pro:     { amount: 4900, label: 'Pro Plan' },
};

// POST /api/payments/create-order
export const createOrder = asyncHandler(async (request, response) => {
  console.log('[createOrder] Request body:', request.body);
  console.log('[createOrder] Authenticated user:', request.user?.id);
  console.log('[createOrder] RAZORPAY_KEY_ID set:', Boolean(process.env.RAZORPAY_KEY_ID));
  console.log('[createOrder] RAZORPAY_KEY_SECRET set:', Boolean(process.env.RAZORPAY_KEY_SECRET));

  const { planSlug } = request.body;
  const plan = PLANS[planSlug];

  console.log('[createOrder] planSlug received:', planSlug);
  console.log('[createOrder] Plan resolved:', plan);

  if (!plan) {
    console.warn('[createOrder] 400 — planSlug not in PLANS map. Received:', planSlug);
    return response.status(400).json({
      success: false,
      message: `Invalid plan. Received: "${planSlug}". Valid values: ${Object.keys(PLANS).join(', ')}`,
    });
  }

  const receipt = `r_${Date.now()}`;  // max 14 chars, always under 40

  let order;
  try {
    order = await createRazorpayOrder({
      amount: plan.amount,
      currency: 'INR',
      receipt,
    });
    console.log('[createOrder] Razorpay order created:', order);
  } catch (razorpayError) {
    console.error('[createOrder] Razorpay SDK error:', razorpayError.message);
    return response.status(500).json({
      success: false,
      message: razorpayError.message,
    });
  }

  response.json({
    success: true,
    order,
    key: process.env.RAZORPAY_KEY_ID,
    planLabel: plan.label,
    amount: plan.amount,
  });
});

// POST /api/payments/verify
export const verifyPayment = asyncHandler(async (request, response) => {
  console.log('[verifyPayment] Request body:', request.body);

  const { razorpay_order_id, razorpay_payment_id, razorpay_signature, planSlug } = request.body;

  const missingFields = ['razorpay_order_id', 'razorpay_payment_id', 'razorpay_signature', 'planSlug']
    .filter((f) => !request.body[f]);

  if (missingFields.length) {
    console.warn('[verifyPayment] Missing fields:', missingFields);
    return response.status(400).json({
      success: false,
      message: `Missing required fields: ${missingFields.join(', ')}`,
    });
  }

  const isValid = verifyRazorpaySignature({
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    signature: razorpay_signature,
  });

  console.log('[verifyPayment] Signature valid:', isValid);

  if (!isValid) {
    return response.status(400).json({ success: false, message: 'Payment signature verification failed' });
  }

  const subscription = await activatePlanAfterPayment({
    userId: request.user.id,
    planSlug,
    orderId: razorpay_order_id,
    paymentId: razorpay_payment_id,
    amount: PLANS[planSlug]?.amount / 100,
  });

  console.log('[verifyPayment] Subscription activated:', subscription);
  response.json({ success: true, message: 'Subscription activated', subscription });
});

// POST /api/payments/activate-free
export const activateFree = asyncHandler(async (request, response) => {
  const subscription = await activateFreePlan(request.user.id);
  response.json({ success: true, message: 'Free plan activated', subscription });
});

// POST /api/payments/webhook  (raw body required)
export const webhook = asyncHandler(async (request, response) => {
  const signature = request.headers['x-razorpay-signature'];
  const isValid = verifyWebhookSignature(request.rawBody, signature);

  if (!isValid) {
    return response.status(400).json({ success: false, message: 'Invalid webhook signature' });
  }

  const event = request.body;
  if (event.event === 'payment.captured') {
    const payment = event.payload.payment.entity;
    await updatePaymentStatus({
      orderId: payment.order_id,
      paymentId: payment.id,
      status: 'captured',
    });
  }

  response.json({ success: true });
});
