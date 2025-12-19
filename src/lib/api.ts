import axios from 'axios'
import { useAuthStore } from '@/store/authStore'
import toast from 'react-hot-toast'

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api'

// Create axios instance
export const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = error.response?.data?.message || 'Something went wrong'
    
    if (error.response?.status === 401) {
      useAuthStore.getState().logout()
      toast.error('Session expired. Please login again.')
      window.location.href = '/auth/login'
    } else if (error.response?.status >= 400) {
      toast.error(message)
    }
    
    return Promise.reject(error)
  }
)

// API endpoints
export const authAPI = {
  login: (credentials: { email: string; password: string }) =>
    api.post('/auth/login', credentials),
  
  register: (userData: {
    name: string
    email: string
    phone: string
    password: string
    role?: string
  }) => api.post('/auth/register', userData),
  
  getProfile: () => api.get('/auth/profile'),
}

export const customerAPI = {
  getOrders: () => api.get('/customer/orders'),
  createOrder: (orderData: any) => api.post('/customer/orders', orderData),
  getOrder: (orderId: string) => api.get(`/customer/orders/${orderId}`),
  cancelOrder: (orderId: string) => api.patch(`/customer/orders/${orderId}/cancel`),
  rateOrder: (orderId: string, rating: number, review?: string) =>
    api.patch(`/customer/orders/${orderId}/rate`, { rating, review }),
  
  getAddresses: () => api.get('/customer/addresses'),
  addAddress: (addressData: any) => api.post('/customer/addresses', addressData),
  updateAddress: (addressId: string, addressData: any) =>
    api.patch(`/customer/addresses/${addressId}`, addressData),
  deleteAddress: (addressId: string) => api.delete(`/customer/addresses/${addressId}`),
  
  getNotifications: () => api.get('/customer/notifications'),
  markNotificationRead: (notificationId: string) =>
    api.patch(`/customer/notifications/${notificationId}/read`),
}

export const adminAPI = {
  getOrders: () => api.get('/admin/orders'),
  assignOrderToBranch: (orderId: string, branchId: string) =>
    api.patch(`/admin/orders/${orderId}/assign-branch`, { branchId }),
  assignOrderToLogistics: (orderId: string, logisticsPartnerId: string) =>
    api.patch(`/admin/orders/${orderId}/assign-logistics`, { logisticsPartnerId }),
  processRefund: (orderId: string, amount: number, reason: string) =>
    api.post(`/admin/orders/${orderId}/refund`, { amount, reason }),
  
  getCustomers: () => api.get('/admin/customers'),
  updateCustomerStatus: (customerId: string, isActive: boolean) =>
    api.patch(`/admin/customers/${customerId}/status`, { isActive }),
  toggleVIPStatus: (customerId: string) =>
    api.patch(`/admin/customers/${customerId}/vip`),
}

export default api