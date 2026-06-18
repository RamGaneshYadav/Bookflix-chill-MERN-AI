import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import BookDetailPage from './pages/BookDetailPage';
import BooksPage from './pages/BooksPage';
import CartPage from './pages/CartPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminBooksPage from './pages/AdminBooksPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminUsersPage from './pages/AdminUsersPage';
import AdminReviewsPage from './pages/AdminReviewsPage';
import AdminOrdersPage from './pages/AdminOrdersPage';
import AdminPaymentsPage from './pages/AdminPaymentsPage';
import AdminCategoriesPage from './pages/AdminCategoriesPage';
import AdminNotificationsPage from './pages/AdminNotificationsPage';
import AdminSettingsPage from './pages/AdminSettingsPage';
import CheckoutPage from './pages/CheckoutPage';
import RecommendationsPage from './pages/RecommendationsPage';
import SubscriptionPage from './pages/SubscriptionPage';
import SubscriptionSuccessPage from './pages/SubscriptionSuccessPage';
import SubscriptionCancelPage from './pages/SubscriptionCancelPage';
import PrivateRoute from './routes/PrivateRoute';
import { setUser } from './store/store';
import { getProfile } from './services/user.service';
import './App.css';

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await getProfile();
        dispatch(setUser({ user: response.data, token: null }));
      } catch (error) {
        // Not logged in yet or session expired
      }
    };
    loadProfile();
  }, [dispatch]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/books" element={<BooksPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/admin-login" element={<AdminLoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/book/:id" element={<BookDetailPage />} />
        <Route path="/cart" element={<PrivateRoute><CartPage /></PrivateRoute>} />
        <Route path="/recommendations" element={<PrivateRoute><RecommendationsPage /></PrivateRoute>} />
        <Route path="/subscription" element={<PrivateRoute><SubscriptionPage /></PrivateRoute>} />
        <Route path="/subscription/success" element={<PrivateRoute><SubscriptionSuccessPage /></PrivateRoute>} />
        <Route path="/subscription/cancel" element={<PrivateRoute><SubscriptionCancelPage /></PrivateRoute>} />
        <Route path="/admin/books" element={<PrivateRoute adminOnly><AdminBooksPage /></PrivateRoute>} />
        <Route path="/admin/users" element={<PrivateRoute adminOnly><AdminUsersPage /></PrivateRoute>} />
        <Route path="/admin/reviews" element={<PrivateRoute adminOnly><AdminReviewsPage /></PrivateRoute>} />
        <Route path="/admin/orders" element={<PrivateRoute adminOnly><AdminOrdersPage /></PrivateRoute>} />
        <Route path="/admin/payments" element={<PrivateRoute adminOnly><AdminPaymentsPage /></PrivateRoute>} />
        <Route path="/admin/categories" element={<PrivateRoute adminOnly><AdminCategoriesPage /></PrivateRoute>} />
        <Route path="/admin/notifications" element={<PrivateRoute adminOnly><AdminNotificationsPage /></PrivateRoute>} />
        <Route path="/admin/settings" element={<PrivateRoute adminOnly><AdminSettingsPage /></PrivateRoute>} />
        <Route path="/dashboard" element={<PrivateRoute><DashboardPage /></PrivateRoute>} />
        <Route path="/admin" element={<PrivateRoute adminOnly><AdminDashboardPage /></PrivateRoute>} />
        <Route path="/checkout" element={<PrivateRoute><CheckoutPage /></PrivateRoute>} />
      </Routes>
    </div>
  );
}

export default App;
