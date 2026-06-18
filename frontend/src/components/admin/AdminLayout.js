import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import AdminSidebar from './AdminSidebar';
import { FaBell, FaSignOutAlt, FaBars } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import Toast from '../Toast';
import { clearUser } from '../../store/store';
import { logout } from '../../services/auth.service';

const AdminLayout = ({ children }) => {
  const [openNotifs, setOpenNotifs] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const sampleItems = ['System backup completed', 'New user registered: alice@example.com', 'Payment succeeded: order #1234'];

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed', error);
    }
    dispatch(clearUser());
    navigate('/admin-login');
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black/50 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSidebarOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.div
        className={`fixed left-0 top-0 z-50 h-full w-64 overflow-y-auto bg-slate-900 text-slate-100 shadow-xl md:relative md:z-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } transition-transform md:translate-x-0`}
      >
        <AdminSidebar />
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="sticky top-0 z-30 border-b border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between px-4 py-4 sm:px-6">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 md:hidden"
              >
                <FaBars className="text-xl" />
              </button>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">Admin Panel</h2>
                <p className="text-sm text-gray-600">Manage Bookflix & Chill</p>
              </div>
            </div>

            {/* Header Actions */}
            <div className="flex items-center gap-4">
              {/* Notifications */}
              <motion.button
                onClick={() => setOpenNotifs((s) => !s)}
                className="relative rounded-lg p-2 text-gray-600 hover:bg-gray-100 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaBell className="text-lg" />
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  3
                </span>
              </motion.button>

              {/* Logout */}
              <motion.button
                onClick={handleLogout}
                className="flex items-center gap-2 rounded-lg bg-red-500 px-3 py-2 text-sm font-semibold text-white hover:bg-red-600 transition"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FaSignOutAlt />
                <span className="hidden sm:inline">Logout</span>
              </motion.button>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-gray-50 p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* Notifications Toast */}
      <Toast open={openNotifs} onClose={() => setOpenNotifs(false)} items={sampleItems} />
    </div>
  );
};

export default AdminLayout;
