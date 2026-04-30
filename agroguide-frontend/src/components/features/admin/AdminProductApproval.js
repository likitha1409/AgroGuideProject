import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle, XCircle, Clock, AlertCircle, Package, Tag,
  DollarSign, Box, Phone, Calendar, RefreshCw, User
} from 'lucide-react';
import api from '../../services/api';

const AdminProductApproval = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [updatingProduct, setUpdatingProduct] = useState(null);

  useEffect(() => {
    fetchPendingProducts();
  }, []);

  const fetchPendingProducts = async () => {
    try {
      setLoading(true);
      const response = await api.get('/pending-products/');
      setProducts(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load pending products: ' + (err.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateStatus = async (productId, status, rejectionReason = '') => {
    setError('');
    setSuccess('');
    setUpdatingProduct(productId);

    try {
      await api.patch(`/products/${productId}/update-status/`, {
        status,
        rejection_reason: rejectionReason || ''
      });
      
      setSuccess(`Product ${status} successfully!`);
      fetchPendingProducts();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update product status');
    } finally {
      setUpdatingProduct(null);
    }
  };

  const handleApprove = (productId) => {
    handleUpdateStatus(productId, 'approved');
  };

  const handleReject = (productId) => {
    const reason = prompt('Enter rejection reason (optional):');
    handleUpdateStatus(productId, 'rejected', reason);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
              <Package className="w-10 h-10 text-blue-600" />
              Admin Product Approval
            </h1>
            <p className="text-gray-600 mt-2">Review and approve seller products</p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={fetchPendingProducts}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-blue-700 flex items-center gap-2"
          >
            <RefreshCw className="w-5 h-5" />
            Refresh
          </motion.button>
        </div>

        {/* Stats */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex items-center gap-4">
            <Clock className="w-12 h-12 text-yellow-600" />
            <div>
              <h2 className="text-3xl font-bold text-gray-800">{products.length}</h2>
              <p className="text-gray-600">Products Awaiting Approval</p>
            </div>
          </div>
        </div>

        {/* Alerts */}
        <AnimatePresence>
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2"
            >
              <AlertCircle className="w-5 h-5" />
              {error}
            </motion.div>
          )}
          {success && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2"
            >
              <CheckCircle className="w-5 h-5" />
              {success}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products List */}
        <div className="space-y-6">
          {products.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-xl shadow">
              <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
              <p className="text-gray-500 text-lg">No pending products!</p>
              <p className="text-gray-400">All products have been reviewed</p>
            </div>
          ) : (
            products.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-yellow-400"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <h3 className="text-xl font-bold text-gray-800">{product.name}</h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        product.category === 'seeds' 
                          ? 'bg-green-100 text-green-800' 
                          : 'bg-blue-100 text-blue-800'
                      }`}>
                        <Tag className="w-3 h-3 inline mr-1" />
                        {product.category}
                      </span>
                      <span className="px-3 py-1 rounded-full text-sm font-medium bg-yellow-100 text-yellow-800 border border-yellow-300">
                        <Clock className="w-4 h-4 inline mr-1" />
                        Pending Review
                      </span>
                    </div>

                    <p className="text-gray-600 mb-4">{product.description}</p>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-xs text-gray-500">Price</p>
                          <p className="font-semibold">₹{product.price}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-gray-700">
                        <Box className="w-5 h-5 text-purple-600" />
                        <div>
                          <p className="text-xs text-gray-500">Quantity</p>
                          <p className="font-semibold">{product.quantity} units</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-gray-700">
                        <User className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-xs text-gray-500">Seller</p>
                          <p className="font-semibold">{product.seller?.username || 'N/A'}</p>
                        </div>
                      </div>

                      {product.contact_mobile && (
                        <div className="flex items-center gap-2 text-gray-700">
                          <Phone className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="text-xs text-gray-500">Contact</p>
                            <p className="font-semibold text-sm">{product.contact_mobile}</p>
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-2 text-gray-700">
                        <Calendar className="w-5 h-5 text-gray-600" />
                        <div>
                          <p className="text-xs text-gray-500">Submitted</p>
                          <p className="font-semibold text-sm">
                            {new Date(product.created_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 pt-4 border-t border-gray-200">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleApprove(product.id)}
                        disabled={updatingProduct === product.id}
                        className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <CheckCircle className="w-5 h-5" />
                        Approve Product
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleReject(product.id)}
                        disabled={updatingProduct === product.id}
                        className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        <XCircle className="w-5 h-5" />
                        Reject Product
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminProductApproval;
