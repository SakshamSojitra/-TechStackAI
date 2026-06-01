import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiArrowRight, FiRefreshCw } from 'react-icons/fi';
import GlassCard from '../components/GlassCard';
import TextField from '../components/TextField';
import Button from '../components/Button';
import LoadingScreen from '../components/LoadingScreen';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, isAuthenticated } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', rememberMe: true });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) navigate('/dashboard', { replace: true });
  }, [isAuthenticated]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(form);
      navigate('/dashboard');
    } catch (submitError) {
      setError(submitError?.response?.data?.message || 'Unable to sign in.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center">
          <p className="mb-4 inline-flex rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-accent">
            Welcome back
          </p>
          <h1 className="font-display text-4xl font-bold text-white md:text-6xl">Sign in to continue your conversations.</h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300">
            Resume your chat history, manage plans, and access the full TechStack AI workspace from any device.
          </p>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-400">
            <span className="rounded-full border border-white/10 px-4 py-2">JWT Auth</span>
            <span className="rounded-full border border-white/10 px-4 py-2">Google Login</span>
            <span className="rounded-full border border-white/10 px-4 py-2">Protected Routes</span>
          </div>
        </div>

        <GlassCard className="p-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white">Sign in</h2>
            <p className="mt-2 text-sm text-slate-400">Use your email, password, or Google account.</p>
          </div>

          {loading && <LoadingScreen />}
          {!loading && (
            <form className="space-y-5" onSubmit={handleSubmit}>
              <TextField
                label="Email"
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                required
              />
              <TextField
                label="Password"
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
              />
              <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-slate-400">
                <label className="flex items-center gap-2">
                  <input type="checkbox" name="rememberMe" checked={form.rememberMe} onChange={handleChange} className="accent-accent" />
                  Remember me
                </label>
                <button type="button" className="text-accent transition hover:text-sky-300">
                  Forgot password?
                </button>
              </div>
              {error && <p className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">{error}</p>}
              <Button type="submit" className="w-full">
                Sign in <FiArrowRight />
              </Button>
              <Button type="button" variant="secondary" className="w-full" onClick={() => window.location.href = `${import.meta.env.VITE_API_URL || 'http://localhost:5000'}/api/auth/google`}>
                <FiRefreshCw /> Continue with Google
              </Button>
            </form>
          )}

          <p className="mt-6 text-sm text-slate-400">
            New here?{' '}
            <Link to="/register" className="text-accent transition hover:text-sky-300">
              Create an account
            </Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
}
