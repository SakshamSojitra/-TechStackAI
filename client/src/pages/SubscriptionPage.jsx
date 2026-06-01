import { useState } from 'react';
import PricingCard from '../components/PricingCard';
import SectionHeading from '../components/SectionHeading';
import GlassCard from '../components/GlassCard';
import Button from '../components/Button';
import Toast from '../components/Toast';
import { useRazorpay } from '../hooks/useRazorpay';
import { useAuth } from '../hooks/useAuth';

const PLANS = [
  {
    slug: 'free',
    title: 'Free Plan',
    price: '$0',
    description: '20 AI messages/day with the basic model.',
    features: ['20 AI messages/day', 'Basic AI model', 'Chat history', 'Community support'],
  },
  {
    slug: 'premium',
    title: 'Premium Plan',
    price: '$19',
    description: 'Unlimited chats with faster responses and priority access.',
    features: ['Unlimited chats', 'Fast responses', 'Advanced AI model', 'Priority access'],
    highlighted: true,
  },
  {
    slug: 'pro',
    title: 'Pro Plan',
    price: '$49',
    description: 'Image understanding, document analysis, and API access.',
    features: ['Everything in Premium', 'Image understanding', 'Document analysis', 'API access'],
  },
];

export default function SubscriptionPage() {
  const { user } = useAuth();
  const [activeSlug, setActiveSlug] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => setToast({ message, type });

  const { initiate, activateFree, loading } = useRazorpay({
    onSuccess: () => {
      showToast('🎉 Subscription Activated! Welcome to your new plan.', 'success');
      setActiveSlug(null);
    },
    onError: (message) => {
      showToast(message || 'Payment failed. Please try again.', 'error');
      setActiveSlug(null);
    },
  });

  const handleChoose = async (plan) => {
    if (!user) return showToast('Please sign in to choose a plan.', 'info');

    setActiveSlug(plan.slug);

    if (plan.slug === 'free') {
      await activateFree();
      return;
    }

    await initiate({
      planSlug: plan.slug,
      userName: user.name,
      userEmail: user.email,
    });
  };

  return (
    <div className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Subscription"
          title="Pick the right plan for your AI workflow"
          description="Upgrade anytime. Payments are processed securely via Razorpay."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {PLANS.map((plan) => (
            <PricingCard
              key={plan.slug}
              {...plan}
              loading={loading && activeSlug === plan.slug}
              onChoose={() => handleChoose(plan)}
            />
          ))}
        </div>
        <GlassCard className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Need an enterprise invoice workflow?</p>
            <p className="mt-1 font-semibold text-white">Contact sales for custom usage, SSO, and team billing.</p>
          </div>
          <Button variant="secondary">Talk to Sales</Button>
        </GlassCard>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
