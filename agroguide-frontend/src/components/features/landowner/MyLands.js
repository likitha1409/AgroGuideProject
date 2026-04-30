// src/components/features/landowner/MyLands.js
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, ArrowLeft, Plus, Edit2, Trash2, CheckCircle, AlertCircle, X, DollarSign, Maximize } from 'lucide-react';
import { landService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';

const MyLands = () => {
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    location: '',
    area_in_acres: '',
    price_per_acre: '',
    soil_type: '',
    water_source: '',
    contact_number: '',
    description: '',
    is_available: true,
    electricity: false,
    road_access: false,
  });
  const navigate = useNavigate();

  useEffect(() => {
    fetchMyLands();
  }, []);

  const fetchMyLands = async () => {
    try {
      setLoading(true);
      const data = await landService.getMyLands();
      setLands(data);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to load lands' });
    } finally {
      setLoading(false);
    }
  };

  const handleAddLand = async (e) => {
    e.preventDefault();
    try {
      await landService.createLand(formData);
      setMessage({ type: 'success', text: 'Land added successfully!' });
      setShowAddModal(false);
      setFormData({
        location: '',
        area_in_acres: '',
        price_per_acre: '',
        soil_type: '',
        water_source: '',
        contact_number: '',
        description: '',
        is_available: true
      });
      fetchMyLands();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.detail || 'Failed to add land' });
    }
  };

  const handleDeleteLand = async (landId) => {
    if (window.confirm('Are you sure you want to delete this land?')) {
      try {
        await landService.deleteLand(landId);
        setMessage({ type: 'success', text: 'Land deleted successfully!' });
        fetchMyLands();
      } catch (error) {
        setMessage({ type: 'error', text: 'Failed to delete land' });
      }
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === 'checkbox' ? checked : value 
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-8 px-4">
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
              <h1 className="text-3xl font-bold text-gray-800">My Lands</h1>
              <p className="text-gray-600">Manage your agricultural properties</p>
            </div>
          </div>
          <button
            onClick={() => setShowAddModal(true)}
            className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold flex items-center"
          >
            <Plus size={20} className="mr-2" />
            Add New Land
          </button>
        </div>

        {/* Owner Info Card */}
        <div className="mb-6 bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-3">Owner Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-gray-600">Name:</span>
              <span className="font-semibold ml-2">{user?.username}</span>
            </div>
            <div>
              <span className="text-gray-600">Phone:</span>
              <span className="font-semibold ml-2">{user?.phone_number || 'Not provided'}</span>
            </div>
            <div>
              <span className="text-gray-600">Total Lands:</span>
              <span className="font-semibold ml-2">{lands.length}</span>
            </div>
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
            {message.type === 'success' ? <CheckCircle className="mr-2" /> : <AlertCircle className="mr-2" />}
            {message.text}
          </motion.div>
        )}

        {/* Lands Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {lands.map((land) => (
            <motion.div
              key={land.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              {/* Land Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center relative">
                <MapPin size={64} className="text-white opacity-50" />
                <span className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
                  land.is_available ? 'bg-green-500 text-white' : 'bg-gray-500 text-white'
                }`}>
                  {land.is_available ? 'Available' : 'Not Available'}
                </span>
              </div>

              {/* Land Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800 flex items-center">
                    <MapPin size={20} className="mr-2 text-green-600" />
                    {land.location}
                  </h3>
                </div>

                <div className="space-y-2 text-sm mb-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 flex items-center">
                      <Maximize size={14} className="mr-1" />
                      Area:
                    </span>
                    <span className="font-semibold">{land.area_in_acres} acres</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600 flex items-center">
                      <DollarSign size={14} className="mr-1" />
                      Price/Acre:
                    </span>
                    <span className="font-semibold text-green-600">₹{land.price_per_acre}</span>
                  </div>
                  <div className="flex items-center justify-between border-t pt-2">
                    <span className="text-gray-600">Total Value:</span>
                    <span className="font-bold text-blue-600 text-lg">
                      ₹{(parseFloat(land.area_in_acres) * parseFloat(land.price_per_acre)).toFixed(2)}
                    </span>
                  </div>
                </div>

                {/* Additional Details */}
                <div className="bg-gray-50 p-3 rounded-lg mb-4 space-y-1 text-xs">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Soil Type:</span>
                    <span className="font-semibold">{land.soil_type || 'N/A'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Water Source:</span>
                    <span className="font-semibold">{land.water_source || 'N/A'}</span>
                  </div>
                  {land.contact_number && (
                    <div className="flex justify-between border-t pt-1">
                      <span className="text-gray-600">Contact:</span>
                      <span className="font-semibold text-blue-600">📞 {land.contact_number}</span>
                    </div>
                  )}
                </div>

                {land.description && (
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">{land.description}</p>
                )}

                <div className="flex space-x-2">
                  <button className="flex-1 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 transition flex items-center justify-center">
                    <Edit2 size={16} className="mr-1" />
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteLand(land.id)}
                    className="flex-1 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition flex items-center justify-center"
                  >
                    <Trash2 size={16} className="mr-1" />
                    Delete
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {lands.length === 0 && (
          <div className="text-center py-16">
            <MapPin size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg mb-4">You haven't added any lands yet</p>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
            >
              Add Your First Land
            </button>
          </div>
        )}
      </div>

      {/* Add Land Modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-lg p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold">Add New Land</h2>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition"
                >
                  <X size={24} />
                </button>
              </div>

              <form onSubmit={handleAddLand} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Location *
                    </label>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                      placeholder="e.g., Village Name, District"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Area (in acres) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      name="area_in_acres"
                      value={formData.area_in_acres}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                      placeholder="Enter area"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Price per Acre (₹) *
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      name="price_per_acre"
                      value={formData.price_per_acre}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                      placeholder="Enter price"
                      required
                    />
                    {formData.area_in_acres && formData.price_per_acre && (
                      <p className="text-xs text-gray-500 mt-1">
                        Total Value: ₹{(parseFloat(formData.area_in_acres) * parseFloat(formData.price_per_acre)).toFixed(2)}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Soil Type
                    </label>
                    <select
                      name="soil_type"
                      value={formData.soil_type}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select soil type</option>
                      <option value="Clay">Clay</option>
                      <option value="Sandy">Sandy</option>
                      <option value="Loamy">Loamy</option>
                      <option value="Black Soil">Black Soil</option>
                      <option value="Red Soil">Red Soil</option>
                      <option value="Alluvial">Alluvial</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Water Source
                    </label>
                    <select
                      name="water_source"
                      value={formData.water_source}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                    >
                      <option value="">Select water source</option>
                      <option value="Borewell">Borewell</option>
                      <option value="Canal">Canal</option>
                      <option value="River">River</option>
                      <option value="Rainwater">Rainwater</option>
                      <option value="Drip Irrigation">Drip Irrigation</option>
                      <option value="Well">Well</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Contact Number *
                    </label>
                    <input
                      type="tel"
                      name="contact_number"
                      value={formData.contact_number}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                      placeholder="e.g., +91 9876543210"
                      required
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Farmers will use this number to contact you about this land
                    </p>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="is_available"
                      checked={formData.is_available}
                      onChange={handleChange}
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label className="ml-2 text-sm font-medium text-gray-700">
                      Available for Rent
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="electricity"
                      checked={formData.electricity}
                      onChange={handleChange}
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label className="ml-2 text-sm font-medium text-gray-700">
                      Has Electricity
                    </label>
                  </div>

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="road_access"
                      checked={formData.road_access}
                      onChange={handleChange}
                      className="w-4 h-4 text-green-600 border-gray-300 rounded focus:ring-green-500"
                    />
                    <label className="ml-2 text-sm font-medium text-gray-700">
                      Road Access
                    </label>
                  </div>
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
                    className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                    placeholder="Add any additional details about the land..."
                  />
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
                    className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                  >
                    Add Land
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

export default MyLands;
