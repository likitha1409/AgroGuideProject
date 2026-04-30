// src/components/features/farmer/MyCrops.js
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, ArrowLeft, Plus, Edit2, Trash2, CheckCircle, AlertCircle, X } from 'lucide-react';
import { cropService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const MyCrops = () => {
  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity_in_kg: '',
    price_per_kg: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyCrops();
  }, []);

  const fetchMyCrops = async () => {
    try {
      setLoading(true);
      const data = await cropService.getMyCrops();
      setCrops(data);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to load crops' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddCrop = async (e) => {
    e.preventDefault();
    try {
      await cropService.createCrop(formData);
      setMessage({ type: 'success', text: 'Crop added successfully!' });
      setShowAddModal(false);
      setFormData({ name: '', description: '', quantity_in_kg: '', price_per_kg: '' });
      fetchMyCrops();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.detail || 'Failed to add crop' });
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-orange-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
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
              <h1 className="text-3xl font-bold text-gray-800">My Crops</h1>
              <p className="text-gray-600">Manage and sell your agricultural produce</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-semibold flex items-center"
          >
            <Plus size={20} className="mr-2" />
            Add New Crop
          </button>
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
            {message.type === 'success' ? <CheckCircle className="mr-2" /> : <AlertCircle className="mr-2" />}
            {message.text}
          </motion.div>
        )}

        {/* Crops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {crops.map((crop) => (
            <motion.div
              key={crop.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              {/* Crop Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-orange-400 to-yellow-500 flex items-center justify-center">
                <Leaf size={64} className="text-white opacity-50" />
              </div>

              {/* Crop Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{crop.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    crop.is_available ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {crop.is_available ? 'Available' : 'Sold Out'}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{crop.description || 'No description'}</p>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Quantity:</span>
                    <span className="font-semibold">{crop.quantity_in_kg} kg</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Price per kg:</span>
                    <span className="font-semibold text-orange-600">₹{crop.price_per_kg}</span>
                  </div>
                  <div className="flex items-center justify-between border-t pt-2">
                    <span className="text-gray-600">Total Value:</span>
                    <span className="font-bold text-green-600 text-lg">
                      ₹{(parseFloat(crop.quantity_in_kg) * parseFloat(crop.price_per_kg)).toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button className="flex-1 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition flex items-center justify-center">
                    <Edit2 size={16} className="mr-1" />
                    Edit
                  </button>
                  <button className="flex-1 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition flex items-center justify-center">
                    <Trash2 size={16} className="mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {crops.length === 0 && (
          <div className="text-center py-16">
            <Leaf size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg mb-4">You haven't added any crops yet</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition font-semibold"
            >
              Add Your First Crop
            </button>
          </div>
        )}
      </div>

      {/* Add Crop Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-lg p-8 max-w-md w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Add New Crop</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddCrop} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Crop Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                    placeholder="e.g., Wheat, Rice, Corn"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows="3"
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                    placeholder="Describe your crop quality, variety, etc."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantity (in kg) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="quantity_in_kg"
                    value={formData.quantity_in_kg}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                    placeholder="Enter quantity"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price per kg (₹) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    name="price_per_kg"
                    value={formData.price_per_kg}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-orange-500"
                    placeholder="Enter price"
                    required
                  />
                  {formData.quantity_in_kg && formData.price_per_kg && (
                    <p className="text-xs text-gray-500 mt-1">
                      Total Value: ₹{(parseFloat(formData.quantity_in_kg) * parseFloat(formData.price_per_kg)).toFixed(2)}
                    </p>
                  )}
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition"
                  >
                    Add Crop
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyCrops;
