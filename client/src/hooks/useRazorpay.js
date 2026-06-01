import { useState } from 'react';
import api from '../services/api';

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) return resolve(true);
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function useRazorpay({ onSuccess, onError }) {
  const [loading, setLoading] = useState(false);

  const initiate = async ({ planSlug, userName, userEmail }) => {
    setLoading(true);
    console.log('[useRazorpay] initiate called with:', { planSlug, userName, userEmail });

    try {
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error('Failed to load Razorpay SDK');

      console.log('[useRazorpay] Sending create-order request with planSlug:', planSlug);
      const { data } = await api.post('/payments/create-order', { planSlug }).catch((err) => {
        console.error('[useRazorpay] create-order axios error:', err.response?.status, err.response?.data);
        throw new Error(err.response?.data?.message || err.message);
      });
      console.log('[useRazorpay] create-order response:', data);
      if (!data.success) throw new Error(data.message);

      const { order, key, planLabel, amount } = data;

      await new Promise((resolve, reject) => {
        const rzp = new window.Razorpay({
          key,
          amount: order.amount,
          currency: order.currency,
          name: 'TechStack AI',
          description: planLabel,
          order_id: order.id,
          prefill: { name: userName, email: userEmail },
          theme: {
            color: '#60A5FA',
            backdrop_color: '#0F172A',
          },
          modal: {
            backdropclose: false,
            escape: true,
            animation: true,
            ondismiss: () => reject(new Error('dismissed')),
          },
          handler: async (paymentResponse) => {
            try {
              const verifyRes = await api.post('/payments/verify', {
                ...paymentResponse,
                planSlug,
              });
              if (!verifyRes.data.success) throw new Error(verifyRes.data.message);
              resolve(verifyRes.data);
            } catch (err) {
              reject(err);
            }
          },
        });

        rzp.on('payment.failed', (response) => {
          reject(new Error(response.error?.description || 'Payment failed'));
        });

        rzp.open();
      }).then((result) => {
        onSuccess?.(result);
      });
    } catch (err) {
      if (err.message !== 'dismissed') {
        onError?.(err.message || 'Payment failed');
      }
    } finally {
      setLoading(false);
    }
  };

  const activateFree = async () => {
    setLoading(true);
    try {
      const { data } = await api.post('/payments/activate-free');
      if (!data.success) throw new Error(data.message);
      onSuccess?.(data);
    } catch (err) {
      onError?.(err.message || 'Failed to activate free plan');
    } finally {
      setLoading(false);
    }
  };

  return { initiate, activateFree, loading };
}
