import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShoppingCart, Search, Package, DollarSign, 
  User, CheckCircle, AlertCircle, Clock, XCircle,
  Leaf, Calendar
} from 'lucide-react';
import api from '../../services/api';

const CropMarketplace = () => {
  const [crops, setCrops] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCrop, setSelectedCrop] = useState(null);
  const [purchaseQuantity, setPurchaseQuantity] = useState('');
  const [activeTab, setActiveTab] = useState('marketplace'); // 'marketplace' or 'my-requests'

  useEffect(() => {
    fetchCrops();
    fetchMyRequests();
  }, []);

  const fetchCrops = async () => {
    try {
      setLoading(true);
      const response = await api.get('/crops/');
      setCrops(response.data);
      setError('');
    } catch (err) {
      setError('Failed to load crops: ' + (err.response?.data?.detail || err.message));
    } finally {
      setLoading(false);
    }
  };

  const fetchMyRequests = async () => {
    try {
      const response = await api.get('/my-purchase-requests/');
      setMyRequests(response.data);
    } catch (err) {
      console.error('Failed to load purchase requests:', err);
    }
  };

  const handlePurchaseRequest = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (parseFloat(purchaseQuantity) > parseFloat(selectedCrop.quantity_in_kg)) {
      setError('Requested quantity exceeds available stock!');
      return;
    }

    try {
      await api.post('/purchase-requests/create/', {
        crop: selectedCrop.id,
        quantity_requested: purchaseQuantity
      });
      setSuccess('Purchase request sent successfully!');
      setSelectedCrop(null);
      setPurchaseQuantity('');
      fetchMyRequests();
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to send purchase request');
    }
  };

  const filteredCrops = crops.filter(crop =>
    crop.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    crop.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-gray-800 flex items-center gap-3">
            <ShoppingCart className="w-10 h-10 text-green-600" />
            Crop Marketplace
          </h1>
          <p className="text-gray-600 mt-2">
            Browse and purchase quality crops directly from farmers
          </p>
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
            onClick={() => setActiveTab('marketplace')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'marketplace'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Browse Crops ({crops.length})
          </button>
          <button
            onClick={() => setActiveTab('my-requests')}
            className={`px-6 py-3 font-semibold transition-colors ${
              activeTab === 'my-requests'
                ? 'text-green-600 border-b-2 border-green-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            My Requests ({myRequests.length})
          </button>
        </div>

        {activeTab === 'marketplace' ? (
          <>
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search crops by name or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent shadow-sm"
                />
              </div>
            </motion.div>

            {/* Crops Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCrops.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <Leaf className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 text-lg">No crops available</p>
                  <p className="text-gray-400">Check back later for new listings</p>
                </div>
              ) : (
                filteredCrops.map((crop) => (
                  <motion.div
                    key={crop.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    whileHover={{ y: -5 }}
                    className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition-all cursor-pointer"
                    onClick={() => setSelectedCrop(crop)}
                  >
                    <div className="h-2 bg-gradient-to-r from-green-400 to-blue-500"></div>
                    
                    <div className="p-6">
                      <h3 className="text-2xl font-bold text-gray-800 mb-2">{crop.name}</h3>
                      <p className="text-gray-600 mb-4 line-clamp-2">{crop.description}</p>

                      <div className="space-y-3 mb-4">
                        <div className="flex items-center gap-2 text-gray-700">
                          <User className="w-5 h-5 text-blue-600" />
                          <span className="text-sm">
                            <span className="font-semibold">{crop.farmer.username}</span>
                          </span>
                        </div>

                        <div className="flex items-center gap-2 text-gray-700">
                          <Package className="w-5 h-5 text-green-600" />
                          <span className="font-semibold">{crop.quantity_in_kg} kg</span>
                          <span className="text-sm text-gray-500">available</span>
                        </div>

                        <div className="flex items-center gap-2 text-gray-700">
                          <DollarSign className="w-5 h-5 text-green-600" />
                          <span className="text-2xl font-bold text-green-600">₹{crop.price_per_kg}</span>
                          <span className="text-sm text-gray-500">/kg</span>
                        </div>

                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <Calendar className="w-4 h-4" />
                          Listed {new Date(crop.created_at).toLocaleDateString()}
                        </div>
                      </div>

                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center gap-2"
                      >
                        <ShoppingCart className="w-5 h-5" />
                        Request Purchase
                      </motion.button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </>
        ) : (
          <div className="space-y-4">
            {myRequests.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl shadow">
                <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No purchase requests yet</p>
                <p className="text-gray-400">Browse the marketplace to get started</p>
              </div>
            ) : (
              myRequests.map((request) => {
                const crop = crops.find(c => c.id === request.crop);
                return (
                  <motion.div
                    key={request.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-xl font-bold text-gray-800 mb-2">
                          {crop?.name || 'Unknown Crop'}
                        </h3>
                        {getStatusBadge(request.status)}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2 text-gray-700">
                        <Package className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-sm text-gray-500">Quantity</p>
                          <p className="font-semibold">{request.quantity_requested} kg</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-gray-700">
                        <DollarSign className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-sm text-gray-500">Total Cost</p>
                          <p className="font-semibold">
                            ₹{crop ? (parseFloat(request.quantity_requested) * parseFloat(crop.price_per_kg)).toFixed(2) : 'N/A'}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-gray-700">
                        <User className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-500">Farmer</p>
                          <p className="font-semibold">{crop?.farmer?.username || 'Unknown'}</p>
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
                  </motion.div>
                );
              })
            )}
          </div>
        )}

        {/* Purchase Modal */}
        <AnimatePresence>
          {selectedCrop && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
              onClick={() => setSelectedCrop(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full p-8"
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-6">
                  Purchase {selectedCrop.name}
                </h2>

                <div className="bg-gray-50 rounded-lg p-6 mb-6 space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Farmer:</span>
                    <span className="font-semibold">{selectedCrop.farmer.username}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available Stock:</span>
                    <span className="font-semibold">{selectedCrop.quantity_in_kg} kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price per kg:</span>
                    <span className="font-semibold text-green-600">₹{selectedCrop.price_per_kg}</span>
                  </div>
                  <div className="pt-3 border-t border-gray-200">
                    <p className="text-gray-600 text-sm">{selectedCrop.description}</p>
                  </div>
                </div>

                <form onSubmit={handlePurchaseRequest} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity to Purchase (kg)
                    </label>
                    <input
                      type="number"
                      value={purchaseQuantity}
                      onChange={(e) => setPurchaseQuantity(e.target.value)}
                      required
                      step="0.01"
                      min="0.01"
                      max={selectedCrop.quantity_in_kg}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      placeholder="Enter quantity"
                    />
                  </div>

                  {purchaseQuantity && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <div className="flex justify-between text-lg">
                        <span className="font-semibold text-gray-700">Total Cost:</span>
                        <span className="font-bold text-green-600 text-2xl">
                          ₹{(parseFloat(purchaseQuantity) * parseFloat(selectedCrop.price_per_kg)).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  )}

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold flex items-center justify-center gap-2"
                    >
                      <CheckCircle className="w-5 h-5" />
                      Send Purchase Request
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedCrop(null)}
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
      </div>
    </div>
  );
};

export default CropMarketplace;
