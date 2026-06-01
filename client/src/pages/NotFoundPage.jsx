import { Link } from 'react-router-dom';
import Button from '../components/Button';

export default function NotFoundPage() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <p className="text-sm uppercase tracking-[0.4em] text-accent">404</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-white md:text-6xl">Page not found</h1>
      <p className="mt-4 max-w-xl text-slate-400">The page you were looking for does not exist or has been moved.</p>
      <Link to="/" className="mt-8">
        <Button>Return Home</Button>
      </Link>
    </div>
  );
}
