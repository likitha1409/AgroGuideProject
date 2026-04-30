// src/components/dashboards/LandOwnerDashboard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, LogOut, Plus, FileText, TrendingUp, AlertCircle, Phone, User as UserIcon } from 'lucide-react';
import { landService } from '../../services/api';

const LandOwnerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalLands: 0,
    availableLands: 0,
    pendingRequests: 0,
    approvedRequests: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [myLands, requestsRaw] = await Promise.all([
        landService.getMyLands(),
        landService.getMyLandRequests()
      ]);
      const requests = Array.isArray(requestsRaw) ? requestsRaw : requestsRaw.results || [];

      setStats({
        totalLands: myLands.length,
        availableLands: myLands.filter(land => land.is_available).length,
        pendingRequests: requests.filter(req => req.status === 'pending').length,
        approvedRequests: requests.filter(req => req.status === 'approved').length
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <MapPin className="text-blue-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Land Owner Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {user?.username}!</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* User Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-md p-6 mb-8"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
                <UserIcon size={32} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{user?.username}</h3>
                <p className="text-gray-600 flex items-center">
                  <Phone size={14} className="mr-1" />
                  {user?.phone_number || 'No phone number'}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Role</p>
              <p className="font-semibold text-blue-600">Land Owner</p>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-lg shadow-md border-l-4 border-blue-500 cursor-pointer"
            onClick={() => navigate('/land-owner/my-lands')}
          >
            <MapPin className="text-blue-600 mb-2" size={32} />
            <h3 className="font-semibold text-2xl">{stats.totalLands}</h3>
            <p className="text-gray-600 text-sm">Total Lands</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-lg shadow-md border-l-4 border-green-500"
          >
            <TrendingUp className="text-green-600 mb-2" size={32} />
            <h3 className="font-semibold text-2xl">{stats.availableLands}</h3>
            <p className="text-gray-600 text-sm">Available for Rent</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-lg shadow-md border-l-4 border-yellow-500 cursor-pointer"
            onClick={() => navigate('/land-owner/requests')}
          >
            <AlertCircle className="text-yellow-600 mb-2" size={32} />
            <h3 className="font-semibold text-2xl">{stats.pendingRequests}</h3>
            <p className="text-gray-600 text-sm">Pending Requests</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
            whileHover={{ scale: 1.05 }}
            className="p-6 bg-white rounded-lg shadow-md border-l-4 border-purple-500"
          >
            <FileText className="text-purple-600 mb-2" size={32} />
            <h3 className="font-semibold text-2xl">{stats.approvedRequests}</h3>
            <p className="text-gray-600 text-sm">Approved Requests</p>
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => navigate('/land-owner/my-lands')}
              className="p-6 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition flex flex-col items-center justify-center space-y-2"
            >
              <MapPin size={32} />
              <span className="font-semibold">Manage My Lands</span>
              <span className="text-xs opacity-80">Add, edit, or delete lands</span>
            </button>

            <button
              onClick={() => navigate('/land-owner/requests')}
              className="p-6 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition flex flex-col items-center justify-center space-y-2"
            >
              <FileText size={32} />
              <span className="font-semibold">View Rental Requests</span>
              <span className="text-xs opacity-80">Approve or reject farmer requests</span>
            </button>

            <button
              onClick={() => navigate('/land-owner/my-lands')}
              className="p-6 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg hover:shadow-lg transition flex flex-col items-center justify-center space-y-2"
            >
              <Plus size={32} />
              <span className="font-semibold">Add New Land</span>
              <span className="text-xs opacity-80">List a new property for rent</span>
            </button>
          </div>
        </div>

        {/* Information Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="bg-blue-50 border border-blue-200 rounded-lg p-6"
        >
          <h3 className="font-semibold text-blue-800 mb-2">💡 Land Owner Tips</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Keep your land details updated with accurate information</li>
            <li>• Respond to farmer requests promptly for better engagement</li>
            <li>• Set competitive prices to attract more renters</li>
            <li>• Mark lands as unavailable when they're already rented</li>
            <li>• Your phone number is visible to farmers for direct contact</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default LandOwnerDashboard;
