import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaChartLine, FaBookOpen, FaHeart, FaBookmark, FaShoppingCart, FaRobot, FaCreditCard, FaHistory, FaCog, FaSignOutAlt } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { clearUser } from '../store/store';
import { logout } from '../services/auth.service';

const navLinks = [
  { label: 'Dashboard', icon: FaChartLine, to: '/dashboard' },
  { label: 'My Books', icon: FaBookOpen, to: '/books' },
  { label: 'Favorites', icon: FaHeart, to: '/books?category=favorites' },
  { label: 'Bookmarks', icon: FaBookmark, to: '/books?category=bookmarks' },
  { label: 'Cart', icon: FaShoppingCart, to: '/cart' },
  { label: 'AI Recommendations', icon: FaRobot, to: '/recommendations' },
  { label: 'Subscription', icon: FaCreditCard, to: '/subscription' },
  { label: 'Reading History', icon: FaHistory, to: '/dashboard' },
  { label: 'Settings', icon: FaCog, to: '/dashboard' },
];

const DashboardSidebar = ({ user }) => {
  const dispatch = useDispatch();
  const [collapsed, setCollapsed] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed', error);
    }
    dispatch(clearUser());
    window.location.href = '/';
  };

  return (
    <motion.aside
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl shadow-cyan-500/5 backdrop-blur-xl ${collapsed ? 'w-20' : 'w-full'}`}
    >
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-500/10 to-transparent" />
      <div className="relative flex h-full flex-col justify-between gap-8 p-6">
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-3xl bg-cyan-400/15 text-cyan-300 shadow-[0_20px_60px_rgba(56,189,248,0.12)]">
              <span className="text-xl font-semibold">B</span>
            </div>
            <div className="space-y-1 overflow-hidden">
              <p className="text-sm uppercase tracking-[0.3em] text-cyan-300/90">Bookflix</p>
              <p className="text-base font-semibold text-white">AI Lounge</p>
            </div>
          </div>

          <div className="space-y-1">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Workspace</p>
            <div className="rounded-3xl border border-slate-900/80 bg-slate-950/60 p-4 shadow-inner shadow-slate-950/20">
              <p className="text-sm text-slate-200">{user?.name ?? 'Guest User'}</p>
              <p className="text-xs text-slate-500">{user?.email ?? 'not signed in'}</p>
            </div>
          </div>

          <nav className="space-y-2">
            {navLinks.map(({ label, icon: Icon, to }) => (
              <Link
                key={label}
                to={to}
                className="group flex items-center gap-3 rounded-3xl border border-transparent px-4 py-3 transition hover:border-cyan-500/30 hover:bg-white/5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950/70 text-cyan-300 transition group-hover:bg-cyan-500/15">
                  <Icon className="text-base" />
                </span>
                <span className="text-sm font-medium text-slate-200">{label}</span>
              </Link>
            ))}
          </nav>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => setCollapsed((value) => !value)}
            className="w-full rounded-3xl border border-slate-900/80 bg-slate-950/60 px-4 py-3 text-left text-sm font-semibold text-slate-200 transition hover:border-cyan-500/30 hover:bg-white/5"
          >
            {collapsed ? 'Expand' : 'Collapse'} menu
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-3xl bg-rose-500/10 px-4 py-3 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/15"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>
    </motion.aside>
  );
};

export default DashboardSidebar;
