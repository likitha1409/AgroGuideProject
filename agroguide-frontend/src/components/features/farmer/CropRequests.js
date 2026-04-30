// src/components/features/farmer/CropRequests.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Leaf, ArrowLeft, User, CheckCircle, XCircle, Clock } from 'lucide-react';
import { cropService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const CropRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await cropService.getMyCropSales();
      const requestsArray = Array.isArray(data) ? data : (data.results || []);
      setRequests(requestsArray);
    } catch (error) {
      console.error('Failed to load requests:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (requestId, action) => {
    try {
      setActionLoading(requestId);
      const status = action === 'approve' ? 'approved' : 'rejected';
      await cropService.updatePurchaseRequestStatus(requestId, status);
      setMessage({ 
        type: 'success', 
        text: `Request ${status} successfully!` 
      });
      fetchRequests();
    } catch (error) {
      console.error('Failed to update request:', error);
      setMessage({ type: 'error', text: 'Failed to update request' });
    } finally {
      setActionLoading(null);
      setTimeout(() => setMessage({ type: '', text: '' }), 3000);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'approved':
        return 'bg-green-100 text-green-800';
      case 'rejected':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock size={16} />;
      case 'approved':
        return <CheckCircle size={16} />;
      case 'rejected':
        return <XCircle size={16} />;
      default:
        return <Clock size={16} />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-yellow-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center space-x-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-white rounded-lg transition"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Crop Purchase Requests</h1>
            <p className="text-gray-600">Manage purchase requests from sellers</p>
          </div>
        </div>

        {/* Message Alert */}
        {message.text && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mb-6 p-4 rounded-lg flex items-center ${
              message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
            }`}
          >
            {message.type === 'success' ? <CheckCircle className="mr-2" /> : <XCircle className="mr-2" />}
            {message.text}
          </motion.div>
        )}

        {/* Requests List */}
        <div className="space-y-4">
          {requests.map((request) => (
            <motion.div
              key={request.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-lg shadow-md overflow-hidden"
            >
              <div className="p-6">
                {/* Request Header */}
                <div className="flex items-center justify-between mb-4 pb-4 border-b">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">
                      Request #{request.id}
                    </h3>
                    <p className="text-sm text-gray-600">
                      Received on {new Date(request.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  <span className={`px-4 py-2 rounded-full text-sm font-semibold flex items-center space-x-2 ${getStatusColor(request.status)}`}>
                    {getStatusIcon(request.status)}
                    <span className="capitalize">{request.status}</span>
                  </span>
                </div>

                {/* Crop & Buyer Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Crop</p>
                    <div className="flex items-center text-gray-800">
                      <Leaf size={16} className="mr-1 text-green-600" />
                      <span className="font-semibold">{request.crop_name || 'N/A'}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Buyer (Seller)</p>
                    <div className="flex items-center text-gray-800">
                      <User size={16} className="mr-1 text-blue-600" />
                      <span className="font-semibold">{request.buyer_name || 'N/A'}</span>
                    </div>
                  </div>
                </div>

                {/* Request Details */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Requested Quantity</p>
                    <p className="font-semibold text-gray-800">{request.quantity_in_kg} kg</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Price per kg</p>
                    <p className="font-semibold text-gray-800">₹{request.price_per_kg}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Total Amount</p>
                    <p className="font-bold text-green-600 text-lg">
                      ₹{(parseFloat(request.quantity_in_kg) * parseFloat(request.price_per_kg)).toFixed(2)}
                    </p>
                  </div>
                </div>

                {/* Purpose */}
                {request.purpose && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-gray-500 mb-1">Purpose</p>
                    <p className="text-sm text-gray-700">{request.purpose}</p>
                  </div>
                )}

                {/* Action Buttons */}
                {request.status === 'pending' && (
                  <div className="mt-4 pt-4 border-t flex space-x-3">
                    <button
                      onClick={() => handleAction(request.id, 'approve')}
                      disabled={actionLoading === request.id}
                      className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold flex items-center justify-center disabled:opacity-50"
                    >
                      <CheckCircle size={18} className="mr-2" />
                      {actionLoading === request.id ? 'Processing...' : 'Approve'}
                    </button>
                    <button
                      onClick={() => handleAction(request.id, 'reject')}
                      disabled={actionLoading === request.id}
                      className="flex-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold flex items-center justify-center disabled:opacity-50"
                    >
                      <XCircle size={18} className="mr-2" />
                      Reject
                    </button>
                  </div>
                )}

                {/* Approval/Rejection Message */}
                {request.status === 'approved' && (
                  <div className="mt-4 pt-4 border-t bg-green-50 p-3 rounded-lg">
                    <p className="text-sm text-green-800">
                      ✅ You approved this request. The buyer will contact you for delivery.
                    </p>
                  </div>
                )}

                {request.status === 'rejected' && (
                  <div className="mt-4 pt-4 border-t bg-red-50 p-3 rounded-lg">
                    <p className="text-sm text-red-800">
                      ❌ You rejected this request.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {requests.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <Leaf size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg mb-4">No purchase requests yet</p>
            <p className="text-gray-500 text-sm">Sellers will send requests when they want to buy your crops</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CropRequests;
