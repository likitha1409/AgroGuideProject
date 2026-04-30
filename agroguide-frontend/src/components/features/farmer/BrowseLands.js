// src/components/features/farmer/BrowseLands.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MapPin, CheckCircle, AlertCircle, ArrowLeft } from 'lucide-react';
import { landService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const BrowseLands = () => {
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedLand, setSelectedLand] = useState(null);
  const [requestData, setRequestData] = useState({ area_requested: '' });
  const [message, setMessage] = useState({ type: '', text: '' });
  const navigate = useNavigate();

  useEffect(() => {
    fetchLands();
  }, []);

  const fetchLands = async () => {
    try {
      setLoading(true);
      const data = await landService.getAllLands();
      setLands(data);
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to load lands' });
    } finally {
      setLoading(false);
    }
  };

  const handleRequestLand = async (land) => {
    try {
      if (!requestData.area_requested || requestData.area_requested <= 0) {
        setMessage({ type: 'error', text: 'Please enter a valid area' });
        return;
      }

      if (parseFloat(requestData.area_requested) > parseFloat(land.available_area)) {
        setMessage({ type: 'error', text: `Only ${land.available_area} acres available` });
        return;
      }

      await landService.createRentalRequest({
        land: land.id,
        area_requested: requestData.area_requested
      });

      setMessage({ type: 'success', text: 'Request sent successfully!' });
      setSelectedLand(null);
      setRequestData({ area_requested: '' });
      fetchLands();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.detail || 'Failed to send request' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-8 px-4">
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
              <h1 className="text-3xl font-bold text-gray-800">Browse Available Lands</h1>
              <p className="text-gray-600">Find the perfect agricultural land for your needs</p>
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
              <div className="h-48 bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center">
                <MapPin size={64} className="text-white opacity-50" />
              </div>

              {/* Land Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{land.location}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    land.is_available ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {land.is_available ? 'Available' : 'Not Available'}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{land.description || 'No description available'}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Total Area:</span>
                    <span className="font-semibold">{land.area_in_acres} acres</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Available:</span>
                    <span className="font-semibold text-green-600">{land.available_area} acres</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Price per Acre:</span>
                    <span className="font-semibold text-blue-600">₹{land.price_per_acre}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500 border-t pt-2">
                    <span>Owner:</span>
                    <span>{land.owner?.username || 'N/A'}</span>
                  </div>
                  {land.contact_number && (
                    <div className="flex items-center justify-between text-sm bg-blue-50 p-2 rounded-lg mt-2">
                      <span className="text-blue-700 font-medium">📞 Contact:</span>
                      <span className="font-semibold text-blue-800">{land.contact_number}</span>
                    </div>
                  )}
                </div>

                {land.is_available && land.available_area > 0 && (
                  <button
                    onClick={() => setSelectedLand(land)}
                    className="w-full mt-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition font-semibold"
                  >
                    Request Land
                  </button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {lands.length === 0 && (
          <div className="text-center py-16">
            <MapPin size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg">No lands available at the moment</p>
          </div>
        )}
      </div>

      {/* Request Modal */}
      {selectedLand && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-8 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold mb-4">Request Land</h2>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2"><strong>Location:</strong> {selectedLand.location}</p>
              <p className="text-sm text-gray-600 mb-2"><strong>Available Area:</strong> {selectedLand.available_area} acres</p>
              <p className="text-sm text-gray-600 mb-4"><strong>Price per Acre:</strong> ₹{selectedLand.price_per_acre}</p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Area Requested (acres)
              </label>
              <input
                type="number"
                step="0.01"
                value={requestData.area_requested}
                onChange={(e) => setRequestData({ area_requested: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-green-500"
                placeholder="Enter area in acres"
              />
              <p className="text-xs text-gray-500 mt-1">
                Total Cost: ₹{(parseFloat(requestData.area_requested) * parseFloat(selectedLand.price_per_acre) || 0).toFixed(2)}
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setSelectedLand(null);
                  setRequestData({ area_requested: '' });
                }}
                className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRequestLand(selectedLand)}
                className="flex-1 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
              >
                Send Request
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default BrowseLands;
