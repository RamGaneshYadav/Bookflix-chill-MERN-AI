import api from './api';

export const getAdminDashboard = () => api.get('/admin/dashboard');
export const getAdminUsers = () => api.get('/admin/users');
export const getAdminBooks = () => api.get('/admin/books');
export const getAdminReviews = () => api.get('/admin/reviews');
export const getAdminAnalytics = () => api.get('/admin/analytics');
export const deleteAdminUser = (id) => api.delete(`/admin/users/${id}`);
export const deleteAdminBook = (id) => api.delete(`/admin/books/${id}`);
export const getAdminOrders = () => api.get('/admin/orders');
export const getAdminPayments = () => api.get('/admin/payments');
export const approveAdminPayment = (id) => api.post(`/admin/payments/${id}/approve`);
