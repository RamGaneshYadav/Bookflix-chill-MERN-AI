import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  FaTachometerAlt,
  FaBook,
  FaUsers,
  FaClipboardList,
  FaMoneyCheckAlt,
  FaTags,
  FaStar,
  FaBell,
  FaCog,
  FaShieldAlt,
  FaChartLine,
} from 'react-icons/fa';

const AdminSidebar = ({ className = '' }) => {
  const location = useLocation();

  const navItems = [
    { label: 'Dashboard', icon: FaTachometerAlt, to: '/admin', badge: null },
    { label: 'Analytics', icon: FaChartLine, to: '/admin/analytics', badge: null },
    { label: 'Manage Books', icon: FaBook, to: '/admin/books', badge: null },
    { label: 'Manage Users', icon: FaUsers, to: '/admin/users', badge: null },
    { label: 'Orders', icon: FaClipboardList, to: '/admin/orders', badge: null },
    { label: 'Payment Approval', icon: FaMoneyCheckAlt, to: '/admin/payments', badge: 2 },
    { label: 'Categories', icon: FaTags, to: '/admin/categories', badge: null },
    { label: 'Reviews', icon: FaStar, to: '/admin/reviews', badge: null },
    { label: 'Notifications', icon: FaBell, to: '/admin/notifications', badge: 3 },
    { label: 'Settings', icon: FaCog, to: '/admin/settings', badge: null },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <aside className={`flex h-full flex-col gap-6 px-4 py-6 ${className}`} aria-label="Admin sidebar">
      {/* Logo/Branding */}
      <motion.div
        className="flex items-center gap-3 border-b border-slate-700 pb-6"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
      >
        <motion.div
          className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 font-bold text-white shadow-lg"
          whileHover={{ scale: 1.05 }}
        >
          <FaShieldAlt className="text-lg" />
        </motion.div>
        <div>
          <p className="text-sm font-bold text-white">Admin</p>
          <p className="text-xs text-slate-400">Bookflix Manager</p>
        </div>
      </motion.div>

      {/* Navigation */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto">
        {navItems.map((item, idx) => {
          const Icon = item.icon;
          const active = isActive(item.to);

          return (
            <motion.div
              key={item.to}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 + idx * 0.02 }}
            >
              <Link
                to={item.to}
                className={`group relative flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                {active && (
                  <motion.div
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 opacity-0"
                    layoutId="active"
                    transition={{ duration: 0.3 }}
                  />
                )}
                <Icon className="relative z-10 text-lg" />
                <span className="relative z-10">{item.label}</span>
                {item.badge && (
                  <span className="relative z-10 ml-auto flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            </motion.div>
          );
        })}
      </nav>

      {/* Footer Info */}
      <motion.div
        className="border-t border-slate-700 pt-6"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        <p className="text-xs text-slate-500">Bookflix & Chill Admin v1.0</p>
        <p className="mt-1 text-xs text-slate-600">© 2024 All rights reserved</p>
      </motion.div>
    </aside>
  );
};

export default AdminSidebar;
