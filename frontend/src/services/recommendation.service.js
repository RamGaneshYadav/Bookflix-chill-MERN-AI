import api from './api';

export const getSimilarBooks = (bookId) => api.get(`/recommendations/similar/${bookId}`);
export const getHybridRecommendations = () => api.get('/recommendations/feed');
