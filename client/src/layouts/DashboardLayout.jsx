import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { FiPlus, FiMessageSquare, FiBookmark, FiSettings, FiLogOut, FiArrowUpRight, FiUser, FiShield } from 'react-icons/fi';
import { useAuth } from '../hooks/useAuth';
import Button from '../components/Button';

const sidebarLinks = [
  { label: 'New Chat', icon: FiPlus, href: '/dashboard' },
  { label: 'Chat History', icon: FiMessageSquare, href: '/dashboard' },
  { label: 'Saved Chats', icon: FiBookmark, href: '/dashboard' },
  { label: 'Upgrade Plan', icon: FiArrowUpRight, href: '/subscription' },
  { label: 'Settings', icon: FiSettings, href: '/settings' },
  { label: 'Profile', icon: FiUser, href: '/profile' },
  { label: 'Admin Panel', icon: FiShield, href: '/admin' },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-bg text-white lg:grid lg:grid-cols-[280px_minmax(0,1fr)_320px]">
      <aside className="hidden border-r border-white/8 bg-panel/80 p-5 backdrop-blur-xl lg:flex lg:flex-col">
        <div className="mb-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/15 text-accent ring-1 ring-accent/30">
              <FiMessageSquare />
            </div>
            <div>
              <p className="font-display text-lg font-bold">TechStack AI</p>
              <p className="text-xs text-slate-400">Intelligent Conversations</p>
            </div>
          </div>
        </div>

        <nav className="space-y-2">
          {sidebarLinks.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition ${
                  isActive ? 'bg-white/10 text-white' : 'text-slate-300 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              <item.icon />
              <span>{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto space-y-4">
          <div className="glass-panel rounded-3xl p-4">
            <p className="text-xs uppercase tracking-[0.25em] text-slate-400">Current User</p>
            <p className="mt-2 font-semibold text-white">{user?.name || 'Guest'}</p>
            <p className="text-sm text-slate-400">{user?.email || 'user@techstack.ai'}</p>
          </div>
          <Button variant="secondary" className="w-full" onClick={handleLogout}>
            <FiLogOut /> Logout
          </Button>
        </div>
      </aside>

      <section className="min-h-screen overflow-y-auto">
        <Outlet />
      </section>

      <aside className="hidden border-l border-white/8 bg-panel/60 p-5 backdrop-blur-xl xl:block">
        <div className="glass-panel rounded-3xl p-5">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-400">User Profile</p>
          <div className="mt-5 flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-accent/15 text-xl font-bold text-accent ring-1 ring-accent/25">
              {user?.name?.charAt(0) || 'T'}
            </div>
            <div>
              <p className="font-semibold text-white">{user?.name || 'TechStack User'}</p>
              <p className="text-sm text-slate-400">{user?.role || 'Member'}</p>
            </div>
          </div>
          <div className="mt-6 grid gap-3 text-sm text-slate-300">
            <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
              <span>Current Plan</span>
              <span className="font-semibold text-accent">Premium</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
              <span>Messages Used</span>
              <span className="font-semibold text-white">12 / 20</span>
            </div>
            <div className="flex items-center justify-between rounded-2xl bg-white/5 px-4 py-3">
              <span>Saved Chats</span>
              <span className="font-semibold text-white">8</span>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
