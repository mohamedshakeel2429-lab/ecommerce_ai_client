import api from './axiosConfig';

export const orderApi = {
  createOrder: (shippingAddress) => api.post('/orders', { shippingAddress }),
  getMyOrders: (params) => api.get('/orders/my-orders', { params }),
  getOrderById: (id) => api.get(`/orders/my-orders/${id}`),
  getAllOrders: (params) => api.get('/orders/admin/all', { params }),
  updateStatus: (id, status) => api.put(`/orders/admin/${id}/status`, { status }),
};
