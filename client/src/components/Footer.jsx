import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/8 bg-black/20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-3 lg:px-8">
        <div>
          <h3 className="font-display text-2xl font-bold text-white">
            TechStack <span className="text-accent">AI</span>
          </h3>
          <p className="mt-4 max-w-md text-sm leading-7 text-slate-400">
            The Future of Intelligent Conversations. Premium AI experiences for teams and individuals.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-8 text-sm text-slate-400 sm:grid-cols-3 lg:col-span-2">
          <div className="space-y-3">
            <p className="font-semibold text-white">Product</p>
            <a href="#features" className="block hover:text-white">Features</a>
            <a href="#pricing" className="block hover:text-white">Pricing</a>
            <a href="#faq" className="block hover:text-white">FAQ</a>
          </div>
          <div className="space-y-3">
            <p className="font-semibold text-white">Account</p>
            <Link to="/login" className="block hover:text-white">Login</Link>
            <Link to="/register" className="block hover:text-white">Register</Link>
            <Link to="/dashboard" className="block hover:text-white">Dashboard</Link>
          </div>
          <div className="space-y-3">
            <p className="font-semibold text-white">Legal</p>
            <p>Privacy</p>
            <p>Terms</p>
            <p>Security</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
