import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getAdminDashboard, getAdminAnalytics, getAdminOrders } from '../services/admin.service';
import AdminLayout from '../components/admin/AdminLayout';
import { motion } from 'framer-motion';
import { FaChartLine, FaShoppingCart, FaUsers, FaBook, FaDollarSign, FaArrowUp } from 'react-icons/fa';

const AdminDashboardPage = () => {
  const [data, setData] = useState({});
  const [analytics, setAnalytics] = useState({ popularAuthors: [] });
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [dashboardRes, analyticsRes, ordersRes] = await Promise.all([
          getAdminDashboard(),
          getAdminAnalytics(),
          getAdminOrders(),
        ]);
        setData(dashboardRes.data);
        setAnalytics(analyticsRes.data);
        setOrders(ordersRes.data.orders || []);
      } catch (err) {
        console.error('Failed to load admin data:', err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const topAuthors = analytics.popularAuthors || [];
  const totalAuthors = topAuthors.length;
  const recentOrders = orders.slice(0, 5) || [];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  const StatCard = ({ icon: Icon, label, value, description, trend, color }) => (
    <motion.div
      variants={itemVariants}
      className={`rounded-2xl border border-slate-200 bg-gradient-to-br ${color} p-6 shadow-lg hover:shadow-xl transition`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{label}</p>
          <p className="mt-4 text-3xl font-bold text-slate-900">{value}</p>
          <p className="mt-2 text-sm text-slate-600">{description}</p>
        </div>
        <div className={`rounded-lg p-3 ${color}`}>
          <Icon className="text-2xl text-slate-700" />
        </div>
      </div>
      {trend && (
        <div className="mt-3 flex items-center gap-1">
          <FaArrowUp className="text-green-500 text-sm" />
          <span className="text-sm font-semibold text-green-600">{trend}</span>
        </div>
      )}
    </motion.div>
  );

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex h-96 items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-slate-200 border-t-cyan-500"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <motion.div className="mx-auto max-w-7xl px-4 py-10 sm:px-6" variants={containerVariants} initial="hidden" animate="show">
        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600">Welcome back</p>
          <h1 className="mt-3 text-4xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="mt-2 text-lg text-slate-600">Monitor your platform's performance and manage operations</p>
        </div>

        {/* Stats Grid */}
        <motion.div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4" variants={containerVariants} initial="hidden" animate="show">
          <StatCard
            icon={FaUsers}
            label="Total Users"
            value={data.users ?? 0}
            description="Registered users on platform"
            color="from-blue-50 to-blue-100"
          />
          <StatCard
            icon={FaBook}
            label="Books Catalog"
            value={data.books ?? 0}
            description="Total books available"
            color="from-purple-50 to-purple-100"
          />
          <StatCard
            icon={FaShoppingCart}
            label="Total Orders"
            value={data.orders ?? recentOrders.length}
            description="Completed transactions"
            color="from-green-50 to-green-100"
            trend="+12% this month"
          />
          <StatCard
            icon={FaDollarSign}
            label="Total Revenue"
            value={`$${(data.totalRevenue || 0).toLocaleString()}`}
            description="All successful payments"
            color="from-yellow-50 to-yellow-100"
            trend="+8% vs last month"
          />
        </motion.div>

        {/* Secondary Stats */}
        <motion.div className="mt-8 grid gap-6 sm:grid-cols-2" variants={containerVariants} initial="hidden" animate="show">
          <StatCard
            icon={FaChartLine}
            label="Reviews"
            value={data.reviews ?? 0}
            description="Customer feedback"
            color="from-pink-50 to-pink-100"
          />
          <StatCard
            icon={FaBook}
            label="Top Authors"
            value={totalAuthors}
            description="Popular authors in catalog"
            color="from-indigo-50 to-indigo-100"
          />
        </motion.div>

        {/* Recent Activity Section */}
        <motion.section className="mt-10 grid gap-6 xl:grid-cols-[2fr_1fr]" variants={containerVariants} initial="hidden" animate="show">
          {/* Recent Orders */}
          <motion.div variants={itemVariants} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Recent Orders</h2>
                <p className="mt-1 text-sm text-slate-600">Latest transactions from your platform</p>
              </div>
              <Link to="/admin/orders" className="rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-white hover:bg-cyan-600 transition">
                View All
              </Link>
            </div>
            <div className="space-y-3">
              {recentOrders.length > 0 ? (
                recentOrders.map((order) => (
                  <div key={order._id} className="flex items-center justify-between border-b border-slate-100 pb-4">
                    <div>
                      <p className="font-semibold text-slate-900">Order #{order._id?.slice(-6) || '#N/A'}</p>
                      <p className="text-sm text-slate-600">{order.user?.name || 'Unknown User'}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-slate-900">${order.totalAmount || 0}</p>
                      <p className={`text-sm font-medium ${order.status === 'completed' ? 'text-green-600' : 'text-yellow-600'}`}>
                        {order.status || 'pending'}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-slate-500">No orders yet</p>
              )}
            </div>
          </motion.div>

          {/* Top Books */}
          <motion.div variants={itemVariants} className="rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-slate-900">Top Trending Books</h2>
              <p className="mt-1 text-sm text-slate-600">Most popular titles</p>
            </div>
            <div className="space-y-4">
              {data.topBooks && data.topBooks.length > 0 ? (
                data.topBooks.slice(0, 5).map((book, idx) => (
                  <div key={book._id} className="flex items-center gap-3 border-b border-slate-100 pb-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100 text-sm font-bold text-cyan-700">
                      {idx + 1}
                    </span>
                    <div className="flex-1">
                      <p className="font-semibold text-slate-900">{book.title}</p>
                      <p className="text-xs text-slate-600">{book.author}</p>
                    </div>
                    <span className="rounded-full bg-green-100 px-2 py-1 text-xs font-semibold text-green-700">
                      {book.likes || 0} ❤️
                    </span>
                  </div>
                ))
              ) : (
                <p className="py-8 text-center text-slate-500">No books available</p>
              )}
            </div>
          </motion.div>
        </motion.section>

        {/* Pending Payments Alert */}
        {(data.pendingPayments ?? 0) > 0 && (
          <motion.div variants={itemVariants} className="mt-10 rounded-2xl border border-yellow-200 bg-yellow-50 p-6">
            <div className="flex items-center gap-4">
              <div className="text-3xl">⚠️</div>
              <div className="flex-1">
                <h3 className="font-bold text-yellow-900">Pending Payments</h3>
                <p className="text-sm text-yellow-800">You have {data.pendingPayments} pending payments awaiting confirmation</p>
              </div>
              <Link to="/admin/payments" className="rounded-lg bg-yellow-600 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-700 transition">
                Review
              </Link>
            </div>
          </motion.div>
        )}
      </motion.div>
    </AdminLayout>
  );
};

export default AdminDashboardPage;
