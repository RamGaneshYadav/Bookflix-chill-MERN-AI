import api from './api';

export const createCheckoutSession = (payload) => api.post('/payments/checkout', payload);
export const handleWebhook = (payload) => api.post('/payments/webhook', payload);
export const getAvailablePlans = () => api.get('/payments/subscriptions');
