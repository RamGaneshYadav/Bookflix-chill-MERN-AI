import api from './api';

export const login = (payload) => api.post('/auth/login', payload);
export const register = (payload) => api.post('/auth/register', payload);
export const refreshToken = () => api.post('/auth/refresh-token');
export const logout = () => api.post('/auth/logout');
export const verifyEmail = (payload) => api.post('/auth/verify-email', payload);
export const forgotPassword = (payload) => api.post('/auth/forgot-password', payload);
export const resetPassword = (payload) => api.post('/auth/reset-password', payload);
