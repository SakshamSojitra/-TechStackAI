import { Navigate, Route, Routes } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import AppRouter from './routes/AppRouter';
import { useAuth } from './hooks/useAuth';

export default function App() {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-bg text-white">
        <div className="glass-panel rounded-3xl px-8 py-6 text-center">
          <div className="mx-auto mb-4 h-3 w-3 rounded-full bg-accent animate-pulse" />
          <p className="text-sm text-slate-300">Loading TechStack AI...</p>
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence mode="wait">
      <Routes>
        <Route path="/*" element={<AppRouter isAuthenticated={isAuthenticated} />} />
        <Route path="*" element={<Navigate to={isAuthenticated ? '/dashboard' : '/'} replace />} />
      </Routes>
    </AnimatePresence>
  );
}
