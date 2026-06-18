import api from './api';

export const getBooks = (params = '') => api.get(`/books${params ? `?${params}` : ''}`);
export const searchBooks = (query) => api.get(`/books/search?q=${encodeURIComponent(query)}`);
export const getFeaturedBooks = () => api.get('/books/featured');
export const getBookSections = () => api.get('/books/sections');
export const getBookById = (id) => api.get(`/books/${id}`);
export const downloadBook = (id) => api.get(`/books/${id}/download`, { responseType: 'blob' });
export const streamBook = (id) => api.get(`/books/${id}/stream`, { responseType: 'blob' });
export const purchaseBook = (id) => api.post(`/books/${id}/purchase`);
export const getBookReviews = (id) => api.get(`/books/${id}/reviews`);
export const createBook = (payload) => api.post('/books', payload);
export const updateBook = (id, payload) => api.put(`/books/${id}`, payload);
export const deleteBook = (id) => api.delete(`/books/${id}`);
export const likeBook = (id) => api.post(`/books/${id}/like`);
export const favoriteBook = (id) => api.post(`/books/${id}/favorite`);
export const bookmarkBook = (id) => api.post(`/books/${id}/bookmark`);
export const toggleCart = (id) => api.post(`/books/${id}/cart`);
export const addReview = (id, payload) => api.post(`/books/${id}/review`, payload);

export const openBookPdf = async (bookId, filename) => {
  try {
    const res = await streamBook(bookId);
    const blob = res.data;
    const url = window.URL.createObjectURL(blob);
    window.open(url, '_blank');
    setTimeout(() => window.URL.revokeObjectURL(url), 5000);
  } catch (error) {
    throw error;
  }
};

export const downloadBookPdf = async (bookId, filename) => {
  try {
    const res = await downloadBook(bookId);
    const blob = res.data;
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename || 'book.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  } catch (error) {
    throw error;
  }
};

