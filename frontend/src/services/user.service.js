import api from './api';

export const getProfile = () => api.get('/users/profile');
export const updateProfile = (payload) => api.put('/users/profile', payload);
export const uploadAvatar = (formData) => api.post('/users/avatar', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getHistory = () => api.get('/users/history');
export const getCart = () => api.get('/users/cart');
export const checkoutCart = () => api.post('/users/checkout');
export const getNotifications = () => api.get('/users/notifications');
export const getRecommendations = () => api.get('/users/recommendations');
export const getAnalytics = () => api.get('/users/analytics');
export const markNotificationRead = (id) => api.post(`/users/notifications/${id}/read`);
