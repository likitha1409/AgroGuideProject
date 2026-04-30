// src/components/features/farmer/MyMachineRequests.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tractor, ArrowLeft, Calendar, CheckCircle, XCircle, Clock } from 'lucide-react';
import { machineService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const MyMachineRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyRequests();
  }, []);

  const fetchMyRequests = async () => {
    try {
      setLoading(true);
      // Use the explicit 'sent' endpoint to get the farmer's sent requests
      const data = await machineService.getMySentMachineRequests ? await machineService.getMySentMachineRequests() : await machineService.getMyRequests();
      const items = Array.isArray(data) ? data : data.results || [];
  setRequests(items);
    } catch (error) {
      console.error('Failed to load requests:', error);
    } finally {
      setLoading(false);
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
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-red-50 py-8 px-4">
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
            <h1 className="text-3xl font-bold text-gray-800">My Machine Requests</h1>
            <p className="text-gray-600">Track your machine rental requests</p>
          </div>
        </div>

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
                      Submitted on {new Date(request.created_at).toLocaleDateString('en-US', {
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

                {/* Machine Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Machine</p>
                    <div className="flex items-center text-gray-800">
                      <Tractor size={16} className="mr-1 text-orange-600" />
                      <span className="font-semibold">{request.machine?.name || request.machine_name || 'N/A'}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Owner</p>
                    <p className="font-semibold text-gray-800">{request.machine?.owner?.username || request.owner_name || 'N/A'} {request.machine?.owner?.phone_number ? `(${request.machine.owner.phone_number})` : ''}</p>
                  </div>
                </div>

                {/* Request Details */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-gray-50 p-4 rounded-lg">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Rental Days</p>
                    <p className="font-semibold text-gray-800">{request.days_requested || request.days} days</p>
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
                    <p className="text-xs text-gray-500 mb-1">Total Cost</p>
                    {(() => {
                      const totalFromApi = request.total_cost;
                      let total = null;
                      if (totalFromApi !== undefined && totalFromApi !== null) {
                        total = Number(totalFromApi);
                      } else if (request.days && request.machine?.price_per_day) {
                        const days = Number(request.days);
                        const price = Number(request.machine.price_per_day);
                        if (!Number.isNaN(days) && !Number.isNaN(price)) {
                          total = days * price;
                        }
                      }
                      return <p className="font-bold text-orange-600 text-lg">{total !== null ? `₹${total}` : ''}</p>;
                    })()}
                  </div>
                </div>

                {/* Purpose */}
                {request.purpose && (
                  <div className="mt-4 pt-4 border-t">
                    <p className="text-xs text-gray-500 mb-1">Purpose</p>
                    <p className="text-sm text-gray-700">{request.purpose}</p>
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
                      ✅ Your request has been approved! Please contact the machine owner for delivery details.
                    </p>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {requests.length === 0 && (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <Tractor size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg mb-4">You haven't requested any machines yet</p>
            <button
              onClick={() => navigate('/farmer/browse-machines')}
              className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-semibold"
            >
              Browse Available Machines
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyMachineRequests;
