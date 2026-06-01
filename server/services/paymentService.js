import Razorpay from 'razorpay';
import crypto from 'crypto';

let _client = null;

export function getRazorpayClient() {
  const keyId     = process.env.RAZORPAY_KEY_ID;
  const keySecret = process.env.RAZORPAY_KEY_SECRET;

  console.log('[Razorpay] KEY_ID   :', keyId     ? `${keyId.slice(0, 8)}...` : 'MISSING');
  console.log('[Razorpay] KEY_SECRET:', keySecret ? `${keySecret.slice(0, 4)}... (len=${keySecret.length})` : 'MISSING');

  if (!keyId || keyId === 'replace_me') {
    throw new Error('RAZORPAY_KEY_ID is missing or not set in .env');
  }
  if (!keySecret || keySecret === 'replace_me') {
    throw new Error('RAZORPAY_KEY_SECRET is missing or not set in .env');
  }
  if (!keyId.startsWith('rzp_')) {
    throw new Error(`RAZORPAY_KEY_ID looks invalid — expected to start with "rzp_test_" or "rzp_live_", got: ${keyId}`);
  }

  if (!_client) {
    _client = new Razorpay({ key_id: keyId, key_secret: keySecret });
  }
  return _client;
}

// Extract a readable message from Razorpay's non-standard error shape
function extractRazorpayError(err) {
  // Razorpay SDK wraps errors as: { statusCode, error: { code, description, ... } }
  if (err?.error?.description) return err.error.description;
  if (err?.error?.code)        return `Razorpay error code: ${err.error.code}`;
  if (err?.message)            return err.message;
  return JSON.stringify(err);
}

export async function createRazorpayOrder({ amount, currency = 'INR', receipt: receiptInput }) {
  let receipt = receiptInput;
  console.log('[createRazorpayOrder] amount:', amount, '| currency:', currency, '| receipt:', receipt);

  if (!amount || amount <= 0) {
    throw new Error(`Invalid amount: ${amount}. Must be a positive integer in paise.`);
  }

  if (!receipt || receipt.length > 40) {
    receipt = `r_${Date.now()}`.substring(0, 40);
  }

  const client = getRazorpayClient();

  try {
    const order = await client.orders.create({
      amount:          Math.round(amount),
      currency,
      receipt,
      payment_capture: 1,
    });
    console.log('[createRazorpayOrder] Order created successfully:', order.id);
    return order;
  } catch (err) {
    const message = extractRazorpayError(err);
    console.error('[createRazorpayOrder] Razorpay API error:', message);
    console.error('[createRazorpayOrder] Full error object:', JSON.stringify(err, null, 2));
    const wrapped = new Error(message);
    wrapped.razorpayError = err;
    throw wrapped;
  }
}

export function verifyRazorpaySignature({ orderId, paymentId, signature }) {
  const body     = `${orderId}|${paymentId}`;
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(body)
    .digest('hex');
  return expected === signature;
}

export function verifyWebhookSignature(rawBody, signature) {
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_WEBHOOK_SECRET)
    .update(rawBody)
    .digest('hex');
  return expected === signature;
}
