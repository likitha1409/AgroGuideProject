// API Service Layer - Connects Frontend to Django Backend
import axios from 'axios';

// Base URL for your Django backend
const API_BASE_URL = 'http://localhost:8000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Function to set the auth token on the API instance
export const setAuthToken = (token) => {
  if (token) {
    api.defaults.headers.common['Authorization'] = `Token ${token}`;
  } else {
    delete api.defaults.headers.common['Authorization'];
  }
};



// ---------------------------------------------------------------------------
// AUTHENTICATION SERVICES
// ---------------------------------------------------------------------------

export const authService = {
  register: async (userData) => {
    const response = await api.post('/register/', {
      username: userData.username,
      email: userData.email,
      phone_number: userData.phone_number,
      password: userData.password,
      role: userData.role,
    });
    return response.data;
  },

  login: async (username, password) => {
    const response = await api.post('/login/', { username, password });
    // Store token and user data
    localStorage.setItem('authToken', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    return response.data;
  },

  logout: async () => {
    await api.post('/logout/');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  logoutAll: async () => {
    await api.post('/logoutall/');
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
  },

  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  },

  isAuthenticated: () => {
    return !!localStorage.getItem('authToken');
  },
};

// User profile helper
export const userService = {
  getProfile: async () => {
    const response = await api.get('/me/');
    return response.data;
  },
  updateProfile: async (data) => {
    const response = await api.put('/me/', data);
    // update local stored user
    if (response.data) {
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  }
};

// ---------------------------------------------------------------------------
// LAND RENTAL SERVICES
// ---------------------------------------------------------------------------

export const landService = {
  // Get all available lands
  getAllLands: async () => {
    const response = await api.get('/lands/');
    return response.data;
  },

  // Get specific land details
  getLandDetails: async (landId) => {
    const response = await api.get(`/lands/${landId}/`);
    return response.data;
  },

  // Create rental request (Farmer)
  createRentalRequest: async (requestData) => {
    const response = await api.post('/requests/create/', requestData);
    return response.data;
  },

  // Get land requests for land owner
  getMyLandRequests: async () => {
    const response = await api.get('/my-land-requests/');
    return response.data;
  },

  // compatibility alias: some older components call getReceivedRequests
  getReceivedRequests: async () => {
    return await module.exports ? module.exports.landService.getMyLandRequests() : await (async () => {
      const response = await api.get('/my-land-requests/');
      return response.data;
    })();
  },

  // Update rental request status (Land Owner)
  updateRequestStatus: async (requestId, status) => {
    const response = await api.patch(`/requests/${requestId}/update-status/`, { status });
    return response.data;
  },

  // Convenience helpers for UI handlers
  approveRequest: async (requestId) => {
    const response = await api.patch(`/requests/${requestId}/update-status/`, { status: 'approved' });
    return response.data;
  },

  rejectRequest: async (requestId, payload = {}) => {
    const body = { status: 'rejected' };
    if (payload.rejection_reason) body.rejection_reason = payload.rejection_reason;
    const response = await api.patch(`/requests/${requestId}/update-status/`, body);
    return response.data;
  },

  // Get farmer's sent land requests
  getMySentLandRequests: async () => {
    const response = await api.get('/my-sent-land-requests/');
    return response.data;
  },

  // compatibility alias used by some components
  getMyRequests: async () => {
    return await module.exports ? module.exports.landService.getMySentLandRequests() : (async () => {
      const response = await api.get('/my-sent-land-requests/');
      return response.data;
    })();
  },

  // Create new land (Land Owner)
  createLand: async (landData) => {
    const response = await api.post('/my-lands/', landData);
    return response.data;
  },

  // Get lands owned by current user
  getMyLands: async () => {
    const response = await api.get('/my-lands/');
    return response.data;
  },

  // Delete a land owned by current user
  deleteLand: async (landId) => {
    const response = await api.delete(`/my-lands/${landId}/`);
    return response.data;
  }
};

// Machine owner helpers
export const machineOwnerService = {
  getMyMachines: async () => {
    const response = await api.get('/my-machines/');
    return response.data;
  },

  createMachine: async (machineData) => {
    const response = await api.post('/my-machines/', machineData);
    return response.data;
  },

  deleteMachine: async (machineId) => {
    const response = await api.delete(`/my-machines/${machineId}/`);
    return response.data;
  },

  getMyMachineRequests: async () => {
    const response = await api.get('/my-machine-requests/');
    return response.data;
  },

  approveMachineRequest: async (requestId) => {
    const response = await api.patch(`/machine-requests/${requestId}/update-status/`, { status: 'approved' });
    return response.data;
  },
  
  rejectMachineRequest: async (requestId, payload = {}) => {
    const body = { status: 'rejected' };
    if (payload.rejection_reason) body.rejection_reason = payload.rejection_reason;
    const response = await api.patch(`/machine-requests/${requestId}/update-status/`, body);
    return response.data;
  }
};

// Seller helpers (products)
export const sellerService = {
  getMyProducts: async () => {
    const response = await api.get('/my-products/');
    return response.data;
  },

  createProduct: async (productData) => {
    const response = await api.post('/my-products/', productData);
    return response.data;
  },

  // Pending products (admin/owner review)
  getPendingProducts: async () => {
    const response = await api.get('/pending-products/');
    return response.data;
  },

  updateProductStatus: async (productId, data) => {
    const response = await api.patch(`/products/${productId}/update-status/`, data);
    return response.data;
  },

  // No specific approve/reject product endpoint exists; orders are used for purchases. We'll provide a placeholder
  deleteProduct: async (productId) => {
    const response = await api.delete(`/my-products/${productId}/`);
    return response.data;
  },

  updateProduct: async (productId, data) => {
    const response = await api.put(`/my-products/${productId}/`, data);
    return response.data;
  }
};

// ---------------------------------------------------------------------------

export const machineService = {
  // Get all available machines
  getAllMachines: async () => {
    const response = await api.get('/machines/');
    const data = response.data;
    // Normalize: backend might return an array, a { results: [] }, or { value: [] }
    if (Array.isArray(data)) return data;
    if (data.results && Array.isArray(data.results)) return data.results;
    if (data.value && Array.isArray(data.value)) return data.value;
    // Fallback: return empty array or attempt to coerce
    return [];
  },

  // Create machine rental request (Farmer)
  createMachineRequest: async (requestData) => {
    // prefer machine_id field for backend compatibility
    const payload = {
      ...requestData,
      machine_id: requestData.machine || requestData.machine_id,
    };
    delete payload.machine;
    const response = await api.post('/machine-requests/create/', payload);
    return response.data;
  },

  // Get machine requests for owner
  getMyMachineRequests: async () => {
    const response = await api.get('/my-machine-requests/');
    return response.data;
  },

  // Update machine request status (Machine Owner)
  updateMachineRequestStatus: async (requestId, status) => {
    const response = await api.patch(`/machine-requests/${requestId}/update-status/`, { status });
    return response.data;
  },

  // Get farmer's sent machine requests
  getMySentMachineRequests: async () => {
    const response = await api.get('/my-sent-machine-requests/');
    return response.data;
  },

  // compatibility alias used by components named getMyRequests
  getMyRequests: async () => {
    const response = await api.get('/my-sent-machine-requests/');
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// MARKETPLACE SERVICES (Seeds & Pesticides)
// ---------------------------------------------------------------------------

export const marketplaceService = {
  // Get all products
  getAllProducts: async () => {
    const response = await api.get('/products/');
    return response.data;
  },

  // Get seller's products
  getMyProducts: async () => {
    const response = await api.get('/my-products/');
    return response.data;
  },

  // Create new product (Seller)
  createProduct: async (productData) => {
    const response = await api.post('/my-products/', productData);
    return response.data;
  },

  // Create order (Farmer)
  createOrder: async (orderData) => {
    const response = await api.post('/orders/create/', orderData);
    return response.data;
  },

  // Get seller's sales
  getMySales: async () => {
    const response = await api.get('/my-sales/');
    return response.data;
  },

  // Update order status (Seller)
  updateOrderStatus: async (orderId, status) => {
    const response = await api.patch(`/orders/${orderId}/update-status/`, { status });
    return response.data;
  },

  // Get farmer's orders
  getMyOrders: async () => {
    const response = await api.get('/my-orders/');
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// CROP SELLING SERVICES
// ---------------------------------------------------------------------------

export const cropService = {
  // Get all available crops
  getAllCrops: async () => {
    const response = await api.get('/crops/');
    return response.data;
  },

  // Get farmer's crops
  getMyCrops: async () => {
    const response = await api.get('/my-crops/');
    return response.data;
  },

  // Create new crop listing (Farmer)
  createCrop: async (cropData) => {
    const response = await api.post('/my-crops/', cropData);
    return response.data;
  },

  // Create purchase request (Seller/Buyer)
  createPurchaseRequest: async (requestData) => {
    const response = await api.post('/purchase-requests/create/', requestData);
    return response.data;
  },

  // Get farmer's crop sales requests
  getMyCropSales: async () => {
    const response = await api.get('/my-crop-sales/');
    return response.data;
  },

  // Update purchase request status (Farmer)
  updatePurchaseRequestStatus: async (requestId, status) => {
    const response = await api.patch(`/purchase-requests/${requestId}/update-status/`, { status });
    return response.data;
  },

  // Get buyer's purchase requests
  getMyPurchaseRequests: async () => {
    const response = await api.get('/my-purchase-requests/');
    return response.data;
  },
};

// ---------------------------------------------------------------------------
// AI TOOLS SERVICES
// ---------------------------------------------------------------------------

export const aiService = {
  // Disease Diagnosis - Upload image
  diagnosePlantDisease: async (imageFile) => {
    const formData = new FormData();
    formData.append('image', imageFile);

    const response = await api.post('/diagnose/', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  // Crop Guide - Get recommendations
  getCropGuide: async (soilData) => {
    const response = await api.post('/crop-guide/', soilData, {
      responseType: 'blob', // PDF file response
    });
    
    // Create download link for PDF
    const url = window.URL.createObjectURL(new Blob([response.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'crop_guide.pdf');
    document.body.appendChild(link);
    link.click();
    link.remove();
    
    return response.data;
  },
};

// Exported API objects
export const cropAPI = {
  getMyCrops: () => api.get('/my-crops/'),
  createCrop: (data) => api.post('/my-crops/', data),
  updateCrop: (id, data) => api.put(`/my-crops/${id}/`, data),
  deleteCrop: (id) => api.delete(`/my-crops/${id}/`),
  updateCropAvailability: (id, is_available) => api.patch(`/my-crops/${id}/`, { is_available }),
  getAllCrops: () => api.get('/crops/'),
};

export const purchaseRequestAPI = {
  create: (data) => api.post('/purchase-requests/create/', data),
  getMyCropSales: () => api.get('/my-crop-sales/'),
  getMyPurchaseRequests: () => api.get('/my-purchase-requests/'),
  updateStatus: (id, status) => api.patch(`/purchase-requests/${id}/update-status/`, { status }),
};

export const landAPI = {
  getLands: () => landService.getAllLands(),
  getLandDetails: (id) => landService.getLandDetails(id),
  createRentalRequest: (data) => landService.createRentalRequest(data),
  getMyLandRequests: () => landService.getMyLandRequests(),
  updateRequestStatus: (id, status) => landService.updateRequestStatus(id, status),
  getMySentLandRequests: () => landService.getMySentLandRequests(),
  createLand: (data) => landService.createLand(data),
  getMyLands: () => landService.getMyLands(),
  deleteLand: (id) => landService.deleteLand(id),
};

export const machineAPI = {
  getMachines: () => machineService.getAllMachines(),
  createMachineRequest: (data) => machineService.createMachineRequest(data),
  getMyMachineRequests: () => machineOwnerService.getMyMachineRequests(),
  updateMachineRequestStatus: (id, status) => machineService.updateMachineRequestStatus(id, status),
  getMySentMachineRequests: () => machineService.getMySentMachineRequests(),
};

export const marketplaceAPI = {
  getProducts: () => marketplaceService.getAllProducts(),
  getMyProducts: () => marketplaceService.getMyProducts(),
  createProduct: (data) => marketplaceService.createProduct(data),
  createOrder: (data) => marketplaceService.createOrder(data),
  getMySales: () => marketplaceService.getMySales(),
  updateOrderStatus: (id, status) => marketplaceService.updateOrderStatus(id, status),
  getMyOrders: () => marketplaceService.getMyOrders(),
};

export default api;
