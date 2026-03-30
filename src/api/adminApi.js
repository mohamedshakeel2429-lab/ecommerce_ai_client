import { api } from './index';

export const adminApi = {
  // Dashboard
  getDashboardStats: () => api.get('/admin/dashboard'),
  
  // Products
  getProducts: (params) => api.get('/admin/products', { params }),
  createProduct: (data) => api.post('/admin/products', data),
  updateProduct: (id, data) => api.put(`/admin/products/${id}`, data),
  deleteProduct: (id) => api.delete(`/admin/products/${id}`),
  
  // Orders
  getOrders: (params) => api.get('/admin/orders', { params }),
  updateOrderStatus: (id, status) => api.put(`/admin/orders/${id}/status`, { status }),
  deleteOrder: (id) => api.delete(`/admin/orders/${id}`),
  
  // Users
  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserStatus: (uid, disabled) => api.put(`/admin/users/${uid}/status`, { disabled }),
  setUserAdmin: (uid, isAdmin) => api.put(`/admin/users/${uid}/admin`, { isAdmin }),
  deleteUser: (uid) => api.delete(`/admin/users/${uid}`)
};
