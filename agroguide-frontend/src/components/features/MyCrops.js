import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wheat, Plus, Edit2, Trash2, Eye, EyeOff, 
  Package, DollarSign, Calendar, AlertCircle,
  CheckCircle, XCircle, Clock, User, Info, X
} from 'lucide-react';
import { cropAPI, purchaseRequestAPI } from '../../services/api';

const MyCrops = () => {
  const [crops, setCrops] = useState([]);
  const [purchaseRequests, setPurchaseRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [activeTab, setActiveTab] = useState('crops'); // 'crops' or 'requests'
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity_in_kg: '',
    price_per_kg: '',
    is_available: true
  });

  useEffect(() => {
    fetchCrops();
    fetchPurchaseRequests();
  }, []);

  const fetchCrops = async () => {
    try {
      setLoading(true);
      const response = await cropAPI.getMyCrops();
      setCrops(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load crops: ' + (err.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
    }
  };

  const fetchPurchaseRequests = async () => {
    try {
      const response = await purchaseRequestAPI.getMyCropSales();
      setPurchaseRequests(response.data);
    } catch (err) {
      console.error('Failed to load purchase requests:', err);
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await cropAPI.createCrop(formData);
      setSuccess('Crop added successfully!');
      setShowAddForm(false);
      setFormData({
        name: '',
        description: '',
        quantity_in_kg: '',
        price_per_kg: '',
        is_available: true
      });
      fetchCrops();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to add crop');
    }
  };

  const handleEdit = (crop) => {
    setSelectedCrop(crop);
    setFormData({
      name: crop.name,
      description: crop.description,
      quantity_in_kg: crop.quantity_in_kg,
      price_per_kg: crop.price_per_kg,
      is_available: crop.is_available
    });
    setShowEditForm(true);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    try {
      await cropAPI.updateCrop(selectedCrop.id, formData);
      setSuccess('Crop updated successfully!');
      setShowEditForm(false);
      setSelectedCrop(null);
      setFormData({
        name: '',
        description: '',
        quantity_in_kg: '',
        price_per_kg: '',
        is_available: true
      });
      fetchCrops();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update crop');
    }
  };

  const handleDeleteConfirm = (crop) => {
    setSelectedCrop(crop);
    setShowDeleteConfirm(true);
  };

  const handleDelete = async () => {
    setError('');
    setSuccess('');

    try {
      await cropAPI.deleteCrop(selectedCrop.id);
      setSuccess('Crop deleted successfully!');
      setShowDeleteConfirm(false);
      setSelectedCrop(null);
      fetchCrops();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to delete crop');
      setShowDeleteConfirm(false);
    }
  };

  const handleViewDetails = (crop) => {
    setSelectedCrop(crop);
    setShowDetailsModal(true);
  };

  const toggleAvailability = async (cropId, currentStatus) => {
    try {
      await cropAPI.updateCropAvailability(cropId, !currentStatus);
      fetchCrops();
      setSuccess('Crop availability updated!');
    } catch (err) {
      setError('Failed to update crop');
    }
  };

  const handleRequestStatusUpdate = async (requestId, status) => {
    try {
      await purchaseRequestAPI.updateStatus(requestId, status);
      setSuccess(`Purchase request ${status}!`);
      fetchPurchaseRequests();
      fetchCrops(); // Refresh crops to show updated quantities
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update request');
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      accepted: 'bg-green-100 text-green-800 border-green-300',
      rejected: 'bg-red-100 text-red-800 border-red-300'
    };

    const icons = {
      pending: <Clock className="w-4 h-4" />,
      accepted: <CheckCircle className="w-4 h-4" />,
      rejected: <XCircle className="w-4 h-4" />
    };

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium border ${styles[status]}`}>
        {icons[status]}
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
                <Wheat className="w-10 h-10 text-green-600" />
                My Crops Marketplace
              </h1>
              <p className="text-gray-600 mt-2">
                Manage your crop listings and purchase requests
              </p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowAddForm(true)}
              className="bg-green-600 text-white px-6 py-3 rounded-lg shadow-lg hover:bg-green-700 flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add New Crop
            </motion.button>
          </div>
        </motion.div>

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

        {/* Tabs */}
        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('crops')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'crops'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            My Crops ({crops.length})
          </button>
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'requests'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Purchase Requests ({purchaseRequests.filter(r => r.status === 'pending').length})
          </button>
        </div>

        {/* Add Crop Modal */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowAddForm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8"
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Add New Crop</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Crop Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="e.g., Organic Rice"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Describe your crop quality, variety, etc."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quantity (kg)
                      </label>
                      <input
                        type="number"
                        name="quantity_in_kg"
                        value={formData.quantity_in_kg}
                        onChange={handleInputChange}
                        required
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="1000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price per kg (₹)
                      </label>
                      <input
                        type="number"
                        name="price_per_kg"
                        value={formData.price_per_kg}
                        onChange={handleInputChange}
                        required
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="50"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="is_available"
                      checked={formData.is_available}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label className="text-sm font-medium text-gray-700">
                      Make available for purchase
                    </label>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold"
                    >
                      Add Crop
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Content */}
        {activeTab === 'crops' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {crops.length === 0 ? (
              <div className="col-span-full text-center py-12">
                <Wheat className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No crops listed yet</p>
                <p className="text-gray-400">Click "Add New Crop" to get started</p>
              </div>
            ) : (
              crops.map((crop) => (
                <motion.div
                  key={crop.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-xl transition-shadow"
                >
                  <div className={`h-2 ${crop.is_available ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                  
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <h3 className="text-xl font-bold text-gray-800">{crop.name}</h3>
                      <button
                        onClick={() => toggleAvailability(crop.id, crop.is_available)}
                        className={`p-2 rounded-lg ${
                          crop.is_available 
                            ? 'bg-green-100 text-green-600 hover:bg-green-200' 
                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                        }`}
                      >
                        {crop.is_available ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                      </button>
                    </div>

                    <p className="text-gray-600 mb-4 line-clamp-2">{crop.description}</p>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Package className="w-5 h-5 text-green-600" />
                        <span className="font-semibold">{crop.quantity_in_kg} kg</span>
                        <span className="text-sm text-gray-500">available</span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-700">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        <span className="font-semibold">₹{crop.price_per_kg}/kg</span>
                        <span className="text-sm text-gray-500">
                          (Total: ₹{(parseFloat(crop.quantity_in_kg) * parseFloat(crop.price_per_kg)).toFixed(2)})
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Calendar className="w-4 h-4" />
                        Listed {new Date(crop.created_at).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-200">
                      <div className="flex items-center justify-between mb-3">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          crop.is_available 
                            ? 'bg-green-100 text-green-800' 
                            : 'bg-gray-100 text-gray-800'
                        }`}>
                          {crop.is_available ? 'Available' : 'Unavailable'}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleViewDetails(crop)}
                          className="flex-1 bg-blue-600 text-white py-2 px-3 rounded-lg hover:bg-blue-700 font-semibold flex items-center justify-center gap-2 text-sm"
                        >
                          <Info className="w-4 h-4" />
                          Details
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleEdit(crop)}
                          className="flex-1 bg-amber-600 text-white py-2 px-3 rounded-lg hover:bg-amber-700 font-semibold flex items-center justify-center gap-2 text-sm"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </motion.button>
                        
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => handleDeleteConfirm(crop)}
                          className="bg-red-600 text-white py-2 px-3 rounded-lg hover:bg-red-700 font-semibold flex items-center justify-center gap-2 text-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {purchaseRequests.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl shadow">
                <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No purchase requests yet</p>
              </div>
            ) : (
              purchaseRequests.map((request) => (
                <motion.div
                  key={request.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-xl font-bold text-gray-800">
                          {crops.find(c => c.id === request.crop)?.name || 'Unknown Crop'}
                        </h3>
                        {getStatusBadge(request.status)}
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          <User className="w-5 h-5 text-blue-600" />
                          <div>
                            <p className="text-sm text-gray-500">Buyer</p>
                            <p className="font-semibold">{request.buyer.username}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-gray-700">
                          <Package className="w-5 h-5 text-green-600" />
                          <div>
                            <p className="text-sm text-gray-500">Quantity</p>
                            <p className="font-semibold">{request.quantity_requested} kg</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 text-gray-700">
                          <Calendar className="w-5 h-5 text-purple-600" />
                          <div>
                            <p className="text-sm text-gray-500">Requested</p>
                            <p className="font-semibold">{new Date(request.created_at).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </div>

                      {request.status === 'pending' && (
                        <div className="flex gap-3 pt-4 border-t border-gray-200">
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleRequestStatusUpdate(request.id, 'accepted')}
                            className="flex-1 bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center gap-2"
                          >
                            <CheckCircle className="w-5 h-5" />
                            Accept
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => handleRequestStatusUpdate(request.id, 'rejected')}
                            className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 font-semibold flex items-center justify-center gap-2"
                          >
                            <XCircle className="w-5 h-5" />
                            Reject
                          </motion.button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* Edit Crop Modal */}
        <AnimatePresence>
          {showEditForm && selectedCrop && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowEditForm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Edit Crop</h2>
                <form onSubmit={handleUpdate} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Crop Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="e.g., Organic Rice"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Description
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      required
                      rows="3"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Describe your crop quality, variety, etc."
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quantity (kg)
                      </label>
                      <input
                        type="number"
                        name="quantity_in_kg"
                        value={formData.quantity_in_kg}
                        onChange={handleInputChange}
                        required
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="1000"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Price per kg (₹)
                      </label>
                      <input
                        type="number"
                        name="price_per_kg"
                        value={formData.price_per_kg}
                        onChange={handleInputChange}
                        required
                        step="0.01"
                        min="0"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                        placeholder="50"
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      name="is_available"
                      checked={formData.is_available}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label className="text-sm font-medium text-gray-700">
                      Make available for purchase
                    </label>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold"
                    >
                      Update Crop
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setShowEditForm(false);
                        setSelectedCrop(null);
                      }}
                      className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Delete Confirmation Modal */}
        <AnimatePresence>
          {showDeleteConfirm && selectedCrop && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowDeleteConfirm(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8"
              >
                <div className="text-center">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
                    <Trash2 className="h-6 w-6 text-red-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Delete Crop</h3>
                  <p className="text-gray-600 mb-6">
                    Are you sure you want to delete <strong>"{selectedCrop.name}"</strong>? 
                    This action cannot be undone.
                  </p>
                  <div className="flex gap-4">
                    <button
                      onClick={handleDelete}
                      className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-semibold"
                    >
                      Yes, Delete
                    </button>
                    <button
                      onClick={() => {
                        setShowDeleteConfirm(false);
                        setSelectedCrop(null);
                      }}
                      className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-lg hover:bg-gray-300 font-semibold"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Crop Details Modal */}
        <AnimatePresence>
          {showDetailsModal && selectedCrop && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setShowDetailsModal(false)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8 max-h-[90vh] overflow-y-auto"
              >
                <div className="flex justify-between items-start mb-6">
                  <h2 className="text-3xl font-bold text-gray-800">{selectedCrop.name}</h2>
                  <button
                    onClick={() => setShowDetailsModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <div className="space-y-6">
                  {/* Status Badge */}
                  <div>
                    <span className={`inline-block px-4 py-2 rounded-full text-sm font-medium ${
                      selectedCrop.is_available 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {selectedCrop.is_available ? '✓ Available for Purchase' : '✗ Not Available'}
                    </span>
                  </div>

                  {/* Description */}
                  <div>
                    <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-2">Description</h3>
                    <p className="text-gray-700 leading-relaxed">{selectedCrop.description}</p>
                  </div>

                  {/* Key Details Grid */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                      <div className="flex items-center gap-2 mb-1">
                        <Package className="w-5 h-5 text-green-600" />
                        <p className="text-sm text-gray-600">Quantity Available</p>
                      </div>
                      <p className="text-2xl font-bold text-gray-800">{selectedCrop.quantity_in_kg} kg</p>
                    </div>

                    <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                      <div className="flex items-center gap-2 mb-1">
                        <DollarSign className="w-5 h-5 text-blue-600" />
                        <p className="text-sm text-gray-600">Price per kg</p>
                      </div>
                      <p className="text-2xl font-bold text-gray-800">₹{selectedCrop.price_per_kg}</p>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg border border-purple-200 col-span-2">
                      <div className="flex items-center gap-2 mb-1">
                        <DollarSign className="w-5 h-5 text-purple-600" />
                        <p className="text-sm text-gray-600">Total Value</p>
                      </div>
                      <p className="text-3xl font-bold text-gray-800">
                        ₹{(parseFloat(selectedCrop.quantity_in_kg) * parseFloat(selectedCrop.price_per_kg)).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Additional Info */}
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Listed on:</span>
                      </div>
                      <span className="font-semibold text-gray-800">
                        {new Date(selectedCrop.created_at).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-gray-200">
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setShowDetailsModal(false);
                        handleEdit(selectedCrop);
                      }}
                      className="flex-1 bg-amber-600 text-white py-3 rounded-lg hover:bg-amber-700 font-semibold flex items-center justify-center gap-2"
                    >
                      <Edit2 className="w-5 h-5" />
                      Edit Crop
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setShowDetailsModal(false);
                        handleDeleteConfirm(selectedCrop);
                      }}
                      className="flex-1 bg-red-600 text-white py-3 rounded-lg hover:bg-red-700 font-semibold flex items-center justify-center gap-2"
                    >
                      <Trash2 className="w-5 h-5" />
                      Delete Crop
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default MyCrops;
