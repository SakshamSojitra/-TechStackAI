import { Link, NavLink } from 'react-router-dom';
import { FiMenu } from 'react-icons/fi';
import Button from './Button';
import { useAuth } from '../hooks/useAuth';

const navItems = [
  { label: 'Features', href: '#features' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-bg/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 font-display text-lg font-bold text-white">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/30">
            <FiMenu />
          </span>
          <span>
            TechStack <span className="text-accent">AI</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.label} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <NavLink to="/dashboard" className="btn-primary">
              Open Dashboard
            </NavLink>
          ) : (
            <>
              <NavLink to="/login" className="btn-secondary hidden sm:inline-flex">
                Sign in
              </NavLink>
              <NavLink to="/register" className="btn-primary">
                Get Started
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
