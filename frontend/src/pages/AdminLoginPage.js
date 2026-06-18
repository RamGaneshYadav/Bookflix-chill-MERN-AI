import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser } from '../store/store';
import { login as loginService } from '../services/auth.service';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaEnvelope, FaLock, FaSpinner } from 'react-icons/fa';

const AdminLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await loginService({ email, password });
      const { user, token } = res.data;

      // Verify admin role
      if (user?.role !== 'admin') {
        setError('This account does not have admin privileges');
        setLoading(false);
        return;
      }

      dispatch(setUser({ user, token }));
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { duration: 0.6 },
    },
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, delay: 0.2 },
    },
  };

  return (
    <motion.div
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-slate-950 to-black"
      variants={containerVariants}
      initial="hidden"
      animate="show"
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-80 w-80 rounded-full bg-cyan-500/10 blur-3xl"></div>
        <div className="absolute -right-40 -bottom-40 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative flex min-h-screen items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <motion.div className="w-full max-w-md" variants={formVariants}>
          {/* Header */}
          <motion.div className="mb-8 text-center" initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <motion.div
              className="mb-4 flex justify-center"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.4, type: 'spring', stiffness: 100 }}
            >
              <div className="rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 p-4">
                <FaShieldAlt className="text-4xl text-white" />
              </div>
            </motion.div>
            <h1 className="text-3xl font-bold text-white">Admin Portal</h1>
            <p className="mt-2 text-slate-400">Bookflix & Chill Administration</p>
          </motion.div>

          {/* Form Card */}
          <motion.div
            className="rounded-3xl border border-slate-700/50 bg-slate-900/80 p-8 shadow-2xl backdrop-blur-xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <p className="text-center text-slate-400">Sign in with your admin credentials</p>

            {error && (
              <motion.div
                className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <p className="text-sm font-medium text-red-400">{error}</p>
              </motion.div>
            )}

            <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
              {/* Email Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
              >
                <label className="block">
                  <span className="text-sm font-semibold text-slate-300">Email Address</span>
                  <div className="relative mt-3">
                    <FaEnvelope className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      disabled={loading}
                      className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 py-3 pl-12 pr-4 text-white placeholder-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-50"
                      placeholder="admin@bookflix.com"
                    />
                  </div>
                </label>
              </motion.div>

              {/* Password Field */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
              >
                <label className="block">
                  <span className="text-sm font-semibold text-slate-300">Password</span>
                  <div className="relative mt-3">
                    <FaLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-600" />
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      disabled={loading}
                      className="w-full rounded-xl border border-slate-600/50 bg-slate-800/50 py-3 pl-12 pr-4 text-white placeholder-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/20 disabled:opacity-50"
                      placeholder="••••••••"
                    />
                  </div>
                </label>
              </motion.div>

              {/* Security Notice */}
              <motion.div
                className="rounded-lg border border-cyan-500/20 bg-cyan-500/5 p-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <p className="text-xs text-cyan-300">🔒 Secure connection. Your credentials are encrypted.</p>
              </motion.div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 font-semibold text-white shadow-lg transition hover:shadow-cyan-500/50 disabled:opacity-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <FaSpinner className="animate-spin" />
                    Signing in...
                  </span>
                ) : (
                  'Sign In'
                )}
              </motion.button>
            </form>

            {/* Footer */}
            <motion.div
              className="mt-6 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 }}
            >
              <p className="text-sm text-slate-500">
                Admin access only
                <br />
                <a href="/" className="mt-2 inline-block text-cyan-400 hover:text-cyan-300">
                  ← Back to Home
                </a>
              </p>
            </motion.div>
          </motion.div>

          {/* Demo Credentials */}
          <motion.div
            className="mt-6 rounded-xl border border-slate-700/50 bg-slate-900/40 p-4 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
          >
            <p className="text-xs text-slate-500">Demo credentials available in documentation</p>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default AdminLoginPage;
