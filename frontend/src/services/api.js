import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (userData) => api.post('/users/register', userData),
  login: (credentials) => api.post('/users/login', credentials),
  getProfile: (userId) => api.get(`/users/${userId}`),
  updateProfile: (userId, userData) => api.put(`/users/${userId}`, userData),
};

export const productService = {
  getAll: () => api.get('/products'),
  getById: (id) => api.get(`/products/${id}`),
  create: (productData) => api.post('/products', productData),
  update: (id, productData) => api.put(`/products/${id}`, productData),
  delete: (id) => api.delete(`/products/${id}`),
  search: (query) => api.get(`/products/search/${query}`),
  addReview: (productId, review) => api.post(`/products/${productId}/reviews`, review),
};

export const categoryService = {
  getAll: () => api.get('/categories'),
  getById: (id) => api.get(`/categories/${id}`),
  create: (categoryData) => api.post('/categories', categoryData),
  update: (id, categoryData) => api.put(`/categories/${id}`, categoryData),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const cartService = {
  getCart: (userId) => api.get(`/cart/${userId}`),
  addToCart: (userId, productId, quantity) =>
    api.post(`/cart/${userId}/add`, { productId, quantity }),
  removeFromCart: (userId, productId) =>
    api.delete(`/cart/${userId}/remove/${productId}`),
  updateQuantity: (userId, productId, quantity) =>
    api.put(`/cart/${userId}/update/${productId}`, { quantity }),
  clearCart: (userId) => api.delete(`/cart/${userId}/clear`),
};

export const orderService = {
  create: (orderData) => api.post('/orders', orderData),
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
  getUserOrders: (userId) => api.get(`/orders/user/${userId}`),
  updateStatus: (id, status) => api.patch(`/orders/${id}/status`, { status }),
  updatePaymentStatus: (id, paymentStatus) =>
    api.patch(`/orders/${id}/payment`, { paymentStatus }),
};

export const paymentService = {
  create: (paymentData) => api.post('/payments', paymentData),
  getAll: () => api.get('/payments'),
  getById: (id) => api.get(`/payments/${id}`),
  updateStatus: (id, status) => api.patch(`/payments/${id}/status`, { status }),
};

export default api;
