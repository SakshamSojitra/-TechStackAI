import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import TextField from '../components/TextField';
import Button from '../components/Button';
import { useAuth } from '../hooks/useAuth';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await register(form);
      navigate('/dashboard');
    } catch (submitError) {
      setError(submitError?.response?.data?.message || 'Unable to create account.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className="order-2 p-8 lg:order-1">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">Create account</h2>
            <p className="mt-2 text-sm text-slate-400">Get started with TechStack AI in under a minute.</p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit}>
            <TextField label="Full name" type="text" name="name" value={form.name} onChange={handleChange} placeholder="Alex Johnson" required />
            <TextField label="Email" type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@company.com" required />
            <TextField label="Password" type="password" name="password" value={form.password} onChange={handleChange} placeholder="Choose a strong password" required />
            <TextField label="Confirm password" type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Repeat password" required />

            {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? 'Creating account...' : 'Create account'} <FiArrowRight />
            </Button>
            <Button type="button" variant="secondary" className="w-full" onClick={() => window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/google`}>
              Continue with Google
            </Button>
          </form>

          <p className="mt-6 text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="text-accent transition hover:text-sky-300">
              Sign in
            </Link>
          </p>
        </GlassCard>

        <div className="order-1 flex flex-col justify-center lg:order-2">
          <p className="mb-4 inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Premium AI workspace
          </p>
          <h1 className="font-display text-4xl font-bold text-white md:text-6xl">Build, save, and scale every chat session.</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
            Personal profiles, payment-ready plans, history search, and protected AI conversations are ready from the start.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {['Subscription plans', 'Conversation history', 'Google OAuth', 'Gemini integration'].map((item) => (
              <div key={item} className="glass-panel rounded-2xl px-4 py-4 text-sm text-slate-300">
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
