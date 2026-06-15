import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Products
export const getProducts = (params = {}) =>
  api.get('/products', { params });

export const getProductById = (id) =>
  api.get(`/products/${id}`);

export const getProductsByCategory = (category) =>
  api.get(`/products/category/${category}`);

export const getCategories = () =>
  api.get('/products/categories/list/all');

export const createProduct = (data) =>
  api.post('/products', data);

export const updateProduct = (id, data) =>
  api.put(`/products/${id}`, data);

export const deleteProduct = (id) =>
  api.delete(`/products/${id}`);

// Quotes
export const getQuotes = (params = {}) =>
  api.get('/quotes', { params });

export const getQuoteStats = () =>
  api.get('/quotes/stats/summary');

export const createQuote = (data) =>
  api.post('/quotes', data);

export const updateQuoteStatus = (id, status) =>
  api.put(`/quotes/${id}/status`, { status });

export const deleteQuote = (id) =>
  api.delete(`/quotes/${id}`);

// FAQ
export const getFAQ = () =>
  api.get('/faq');

export const createFAQ = (data) =>
  api.post('/faq', data);

export const updateFAQ = (id, data) =>
  api.put(`/faq/${id}`, data);

export const deleteFAQ = (id) =>
  api.delete(`/faq/${id}`);

export const reorderFAQ = (items) =>
  api.put('/faq/reorder/all', { items });

// Authentication
export const login = (email, password) =>
  api.post('/auth/login', { email, password });

export const logout = () =>
  api.post('/auth/logout');

export const getCurrentUser = () =>
  api.get('/admin/me');

// Admin Users
export const getUsers = () =>
  api.get('/admin/users');

export const createUser = (data) =>
  api.post('/admin/users', data);

export const updateUser = (id, data) =>
  api.put(`/admin/users/${id}`, data);

export const deleteUser = (id) =>
  api.delete(`/admin/users/${id}`);

export default api;
