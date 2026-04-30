// src/components/features/landowner/LandRequests.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, ArrowLeft, User, Calendar, CheckCircle, XCircle, Clock, Phone } from 'lucide-react';
import { landService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const LandRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [filterStatus, setFilterStatus] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      // use the owner-specific endpoint
      const data = await landService.getMyLandRequests();
      // some backends return { results: [...] } (paginated) or an array directly
      const items = Array.isArray(data) ? data : data.results || [];
      setRequests(items);
    } catch (error) {
      console.error('Failed to load requests:', error);
      setMessage({ type: 'error', text: 'Failed to load requests' });
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (requestId) => {
    try {
      setActionLoading(requestId);
      await landService.approveRequest(requestId);
      setMessage({ type: 'success', text: 'Request approved successfully!' });
      fetchRequests();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to approve request' });
    } finally {
      setActionLoading(null);
    }
  };

  const handleReject = async (requestId) => {
    const reason = prompt('Please provide a reason for rejection (optional):');
    try {
      setActionLoading(requestId);
      await landService.rejectRequest(requestId, { rejection_reason: reason || 'Not suitable' });
      setMessage({ type: 'success', text: 'Request rejected successfully!' });
      fetchRequests();
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to reject request' });
    } finally {
      setActionLoading(null);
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

  const filteredRequests = filterStatus === 'all' 
    ? requests 
    : requests.filter(req => req.status === filterStatus);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate(-1)}
              className="p-2 hover:bg-white rounded-lg transition"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Land Rental Requests</h1>
              <p className="text-gray-600">Manage farmer requests for your lands</p>
            </div>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex space-x-2 bg-white p-2 rounded-lg shadow-md">
          {['all', 'pending', 'approved', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`flex-1 py-2 px-4 rounded-lg font-semibold transition ${
                filterStatus === status
                  ? 'bg-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              <span className="ml-2 text-xs">
                ({status === 'all' ? requests.length : requests.filter(r => r.status === status).length})
              </span>
            </button>
          ))}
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
          {filteredRequests.map((request) => (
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

                {/* Farmer & Land Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div className="bg-blue-50 p-4 rounded-lg">
                    <p className="text-xs text-blue-600 font-semibold mb-2">FARMER DETAILS</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex items-center">
                        <User size={16} className="mr-2 text-blue-600" />
                        <span className="font-semibold">{request.farmer?.username || request.farmer?.name || 'N/A'}</span>
                      </div>
                      {request.farmer?.phone_number && (
                        <div className="flex items-center">
                          <Phone size={16} className="mr-2 text-blue-600" />
                          <span className="font-semibold">{request.farmer.phone_number}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-green-50 p-4 rounded-lg">
                    <p className="text-xs text-green-600 font-semibold mb-2">LAND DETAILS</p>
                    <div className="space-y-2 text-sm">
                        <div className="flex items-center">
                          <MapPin size={16} className="mr-2 text-green-600" />
                          <span className="font-semibold">{request.land?.location || request.land_location || 'N/A'}</span>
                        </div>
                    </div>
                  </div>
                </div>

                {/* Request Details */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-gray-50 p-4 rounded-lg mb-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Requested Area</p>
                    <p className="font-semibold text-gray-800">{request.area_requested || request.requested_area || ''} acres</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Start Date</p>
                    <div className="flex items-center text-gray-800">
                      <Calendar size={14} className="mr-1" />
                      <span className="font-semibold text-sm">{request.start_date ? new Date(request.start_date).toLocaleDateString() : 'Not provided'}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">End Date</p>
                    <div className="flex items-center text-gray-800">
                      <Calendar size={14} className="mr-1" />
                      <span className="font-semibold text-sm">{request.end_date ? new Date(request.end_date).toLocaleDateString() : 'Not provided'}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Rental Amount</p>
                    {(() => {
                      // compute total cost robustly (API may provide total_cost or we can multiply strings)
                      const totalFromApi = request.total_cost;
                      let total = null;
                      if (totalFromApi !== undefined && totalFromApi !== null) {
                        total = Number(totalFromApi);
                      } else if (request.area_requested && request.land?.price_per_acre) {
                        const area = Number(request.area_requested);
                        const price = Number(request.land.price_per_acre);
                        if (!Number.isNaN(area) && !Number.isNaN(price)) {
                          total = area * price;
                        }
                      }

                      return (
                        <p className="font-bold text-green-600 text-lg">{total !== null ? `₹${total}` : ''}</p>
                      );
                    })()}
                  </div>
                </div>

                {/* Purpose */}
                {request.purpose && (
                  <div className="mb-4">
                    <p className="text-xs text-gray-500 mb-1">Purpose</p>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{request.purpose}</p>
                  </div>
                )}

                {/* Action Buttons for Pending Requests */}
                {request.status === 'pending' && (
                  <div className="flex space-x-3 pt-4 border-t">
                    <button
                      onClick={() => handleApprove(request.id)}
                      disabled={actionLoading === request.id}
                      className="flex-1 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold flex items-center justify-center disabled:opacity-50"
                    >
                      <CheckCircle size={18} className="mr-2" />
                      {actionLoading === request.id ? 'Processing...' : 'Approve Request'}
                    </button>
                    <button
                      onClick={() => handleReject(request.id)}
                      disabled={actionLoading === request.id}
                      className="flex-1 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition font-semibold flex items-center justify-center disabled:opacity-50"
                    >
                      <XCircle size={18} className="mr-2" />
                      Reject Request
                    </button>
                  </div>
                )}

                {/* Rejection Reason */}
                {request.status === 'rejected' && request.rejection_reason && (
                  <div className="mt-4 pt-4 border-t bg-red-50 p-3 rounded-lg">
                    <p className="text-xs text-red-600 font-semibold mb-1">Rejection Reason</p>
                    <p className="text-sm text-red-800">{request.rejection_reason}</p>
                  </div>
                )}

                {/* Approval Message */}
                {request.status === 'approved' && (
                  <div className="mt-4 pt-4 border-t bg-green-50 p-3 rounded-lg">
                    <p className="text-sm text-green-800">
                      ✅ Request approved! The farmer can now proceed with the rental. Please contact them for further arrangements.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {filteredRequests.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <MapPin size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg mb-2">No {filterStatus !== 'all' ? filterStatus : ''} requests found</p>
            <p className="text-gray-500 text-sm">Farmers will send requests when they want to rent your land</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default LandRequests;
