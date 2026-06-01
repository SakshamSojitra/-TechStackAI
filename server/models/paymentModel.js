import { query, sql } from '../config/db.js';

export async function recordPayment(payload) {
  const result = await query(
    `INSERT INTO Payments (userId, amount, currency, status, provider, providerPaymentId, providerOrderId, metadata)
     OUTPUT INSERTED.*
     VALUES (@userId, @amount, @currency, @status, @provider, @providerPaymentId, @providerOrderId, @metadata)`,
    {
      userId: payload.userId,
      amount: payload.amount,
      currency: payload.currency || 'INR',
      status: payload.status || 'pending',
      provider: 'razorpay',
      providerPaymentId: payload.razorpay_payment_id || null,
      providerOrderId: payload.razorpay_order_id || null,
      metadata: payload.metadata ? JSON.stringify(payload.metadata) : null,
    }
  );
  return result.recordset[0];
}

export async function updatePaymentStatus({ orderId, paymentId, status }) {
  await query(
    `UPDATE Payments SET status = @status, providerPaymentId = @paymentId, updatedAt = SYSUTCDATETIME()
     WHERE providerOrderId = @orderId`,
    { status, paymentId, orderId }
  );
}

export async function activatePlanAfterPayment({ userId, planSlug, orderId, paymentId, amount }) {
  // Resolve subscription plan id from slug
  const planResult = await query(
    `SELECT id FROM Subscriptions WHERE slug = @planSlug`,
    { planSlug }
  );
  const plan = planResult.recordset[0];
  if (!plan) throw new Error(`Plan not found: ${planSlug}`);

  const subscriptionId = plan.id;
  const startsAt = new Date();
  const endsAt = new Date(startsAt);
  endsAt.setMonth(endsAt.getMonth() + 1);

  // Deactivate any existing active subscription
  await query(
    `UPDATE UserSubscriptions SET status = 'expired'
     WHERE userId = @userId AND status = 'active'`,
    { userId }
  );

  // Insert new active subscription
  const subResult = await query(
    `INSERT INTO UserSubscriptions (userId, subscriptionId, status, startsAt, endsAt)
     OUTPUT INSERTED.*
     VALUES (@userId, @subscriptionId, 'active', @startsAt, @endsAt)`,
    { userId, subscriptionId, startsAt, endsAt }
  );

  // Record payment as captured
  await recordPayment({
    userId,
    amount,
    currency: 'INR',
    status: 'captured',
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    metadata: { planSlug },
  });

  return subResult.recordset[0];
}

export async function activateFreePlan(userId) {
  const planResult = await query(
    `SELECT id FROM Subscriptions WHERE slug = 'free'`,
    {}
  );
  const plan = planResult.recordset[0];
  if (!plan) throw new Error('Free plan not found');

  await query(
    `UPDATE UserSubscriptions SET status = 'expired'
     WHERE userId = @userId AND status = 'active'`,
    { userId }
  );

  const result = await query(
    `INSERT INTO UserSubscriptions (userId, subscriptionId, status)
     OUTPUT INSERTED.*
     VALUES (@userId, @subscriptionId, 'active')`,
    { userId, subscriptionId: plan.id }
  );
  return result.recordset[0];
}
