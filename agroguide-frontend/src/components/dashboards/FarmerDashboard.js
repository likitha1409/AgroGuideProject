// src/components/dashboards/FarmerDashboard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wheat, LogOut, User, MapPin, Tractor, ShoppingCart, 
  Leaf, Brain, FileText, Package, AlertCircle, X, Check, 
  Youtube, PlayCircle 
} from 'lucide-react';
import { landService, machineService, marketplaceService } from '../../services/api';
import api from '../../services/api';

const FarmerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState('overview');
  const [stats, setStats] = useState({
    totalLands: 0,
    totalMachines: 0,
    totalProducts: 0,
    myRequests: 0
  });
  const [products, setProducts] = useState([]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [orderError, setOrderError] = useState('');
  const [orderSuccess, setOrderSuccess] = useState('');
  const [orderLoading, setOrderLoading] = useState(false);

  // Farming tutorial videos - curated collection
  const farmingTutorials = [
    {
      id: 1,
      title: "Advanced Farming Techniques",
      description: "Learn modern and advanced farming methods",
      videoId: "Omi3oewyIqg",
      category: "Advanced",
      duration: "12:30"
    },
    {
      id: 2,
      title: "Agricultural Best Practices",
      description: "Essential farming practices for better yield",
      videoId: "3C9hePUekXc",
      category: "Best Practices",
      duration: "15:45"
    },
    {
      id: 3,
      title: "Sustainable Farming Methods",
      description: "Sustainable agriculture and farming techniques",
      videoId: "kUa-IU0LqSA",
      category: "Sustainable",
      duration: "18:20"
    },
    {
      id: 4,
      title: "Modern Agriculture Guide",
      description: "Complete guide to modern agricultural practices",
      videoId: "x_llwAeYOGQ",
      category: "Modern",
      duration: "14:15"
    },
    {
      id: 5,
      title: "Modern Farming Techniques",
      description: "Learn about modern farming methods and best practices",
      videoId: "FW_bw9jdrlQ",
      category: "Modern Methods",
      duration: "16:30"
    },
    {
      id: 6,
      title: "Agricultural Innovation",
      description: "Latest innovations and technology in agriculture",
      videoId: "QNxc0-PEjWs",
      category: "Innovation",
      duration: "19:45"
    }
  ];

  const handleWatchVideo = (videoId) => {
    window.open(`https://www.youtube.com/watch?v=${videoId}`, '_blank');
  };

  useEffect(() => {
    fetchDashboardData();
    fetchProducts();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [lands, machines, products] = await Promise.all([
        landService.getAllLands(),
        machineService.getAllMachines(),
        marketplaceService.getAllProducts()
      ]);
      
      setStats({
        totalLands: lands.length,
        totalMachines: machines.length,
        totalProducts: products.length,
        myRequests: 0
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await api.get('/products/');
      // Filter only approved products
      const approvedProducts = response.data.filter(p => p.status === 'approved');
      setProducts(approvedProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
    }
  };

  const handleOrderProduct = (product) => {
    setSelectedProduct(product);
    setOrderQuantity(1);
    setOrderError('');
    setOrderSuccess('');
    setShowOrderModal(true);
  };

  const handleSubmitOrder = async () => {
    setOrderError('');
    setOrderSuccess('');
    setOrderLoading(true);

    try {
      await api.post('/orders/create/', {
        product: selectedProduct.id,
        quantity: parseInt(orderQuantity)
      });
      
      setOrderSuccess('Order placed successfully!');
      setTimeout(() => {
        setShowOrderModal(false);
        setOrderSuccess('');
      }, 2000);
    } catch (error) {
      setOrderError(error.response?.data?.detail || 'Failed to place order');
    } finally {
      setOrderLoading(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50">
      {/* Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <Wheat className="text-green-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Farmer Dashboard</h1>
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

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-8"
        >
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <User className="text-green-600" size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Welcome to Your Dashboard!</h2>
              <p className="text-gray-600">Manage your farming activities here</p>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-green-50 rounded-lg border border-green-200 cursor-pointer"
              onClick={() => setActiveSection('lands')}
            >
              <MapPin className="text-green-600 mb-2" size={32} />
              <h3 className="font-semibold text-2xl">{stats.totalLands}</h3>
              <p className="text-gray-600 text-sm">Available Lands</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-blue-50 rounded-lg border border-blue-200 cursor-pointer"
              onClick={() => setActiveSection('machines')}
            >
              <Tractor className="text-blue-600 mb-2" size={32} />
              <h3 className="font-semibold text-2xl">{stats.totalMachines}</h3>
              <p className="text-gray-600 text-sm">Machines Available</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-purple-50 rounded-lg border border-purple-200 cursor-pointer"
              onClick={() => setActiveSection('marketplace')}
            >
              <ShoppingCart className="text-purple-600 mb-2" size={32} />
              <h3 className="font-semibold text-2xl">{stats.totalProducts}</h3>
              <p className="text-gray-600 text-sm">Products Available</p>
            </motion.div>

            <motion.div
              whileHover={{ scale: 1.05 }}
              className="p-6 bg-orange-50 rounded-lg border border-orange-200 cursor-pointer"
              onClick={() => setActiveSection('crops')}
            >
              <Leaf className="text-orange-600 mb-2" size={32} />
              <h3 className="font-semibold text-2xl">My Crops</h3>
              <p className="text-gray-600 text-sm">Sell your crops</p>
            </motion.div>
          </div>

          {/* Farming Video Tutorials Section */}
          <div className="mt-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Youtube className="text-red-600" size={28} />
                Farming Video Tutorials
              </h3>
              <button
                onClick={() => setActiveSection('tutorials')}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition flex items-center gap-2"
              >
                <PlayCircle size={20} />
                View All
              </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {farmingTutorials.slice(0, 4).map((tutorial) => (
                <motion.div
                  key={tutorial.id}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 cursor-pointer"
                  onClick={() => handleWatchVideo(tutorial.videoId)}
                >
                  <div className="relative">
                    <img
                      src={`https://img.youtube.com/vi/${tutorial.videoId}/mqdefault.jpg`}
                      alt={tutorial.title}
                      className="w-full h-32 object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                      <PlayCircle className="text-white" size={48} />
                    </div>
                    <div className="absolute top-2 right-2 bg-red-600 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                      <Youtube size={12} />
                      Video
                    </div>
                  </div>
                  <div className="p-3">
                    <span className="text-xs font-semibold text-red-600 bg-red-50 px-2 py-1 rounded">
                      {tutorial.category}
                    </span>
                    <h4 className="font-semibold text-sm mt-2 line-clamp-2">{tutorial.title}</h4>
                    <p className="text-xs text-gray-600 mt-1 line-clamp-2">{tutorial.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* My Activity Section */}
          <div className="mt-8">
            <h3 className="text-xl font-bold mb-4">My Activity</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <button
                onClick={() => navigate('/farmer/my-crops')}
                className="p-4 bg-orange-100 text-orange-700 rounded-lg hover:shadow-lg transition flex flex-col items-center justify-center space-y-2"
              >
                <Leaf size={24} />
                <span className="font-semibold">My Crops</span>
              </button>

              <button
                onClick={() => navigate('/farmer/my-orders')}
                className="p-4 bg-blue-100 text-blue-700 rounded-lg hover:shadow-lg transition flex flex-col items-center justify-center space-y-2"
              >
                <Package size={24} />
                <span className="font-semibold">My Orders</span>
              </button>

              <button
                onClick={() => navigate('/farmer/land-requests')}
                className="p-4 bg-green-100 text-green-700 rounded-lg hover:shadow-lg transition flex flex-col items-center justify-center space-y-2"
              >
                <MapPin size={24} />
                <span className="font-semibold">Land Requests</span>
              </button>

              <button
                onClick={() => navigate('/farmer/machine-requests')}
                className="p-4 bg-purple-100 text-purple-700 rounded-lg hover:shadow-lg transition flex flex-col items-center justify-center space-y-2"
              >
                <Tractor size={24} />
                <span className="font-semibold">Machine Requests</span>
              </button>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-8">
            <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button
                onClick={() => navigate('/farmer/disease-diagnosis')}
                className="p-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:shadow-lg transition flex items-center justify-center space-x-2"
              >
                <Brain size={24} />
                <span className="font-semibold">AI Disease Diagnosis</span>
              </button>

              <button
                onClick={() => navigate('/farmer/crop-guide')}
                className="p-4 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:shadow-lg transition flex items-center justify-center space-x-2"
              >
                <FileText size={24} />
                <span className="font-semibold">Crop Guide</span>
              </button>

              <button
                onClick={() => navigate('/farmer/my-crops')}
                className="p-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:shadow-lg transition flex items-center justify-center space-x-2"
              >
                <Wheat size={24} />
                <span className="font-semibold">My Crops Marketplace</span>
              </button>

              <button
                onClick={() => navigate('/farmer/crop-requests')}
                className="p-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-lg hover:shadow-lg transition flex items-center justify-center space-x-2"
              >
                <Leaf size={24} />
                <span className="font-semibold">Crop Purchase Requests</span>
              </button>

              <button
                onClick={() => navigate('/farmer/crop-marketplace')}
                className="p-4 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:shadow-lg transition flex items-center justify-center space-x-2"
              >
                <ShoppingCart size={24} />
                <span className="font-semibold">Browse Crops</span>
              </button>
            </div>
          </div>

          {/* Active Section Content */}
          <div className="mt-8">
            {activeSection === 'overview' && (
              <div className="p-6 bg-emerald-50 rounded-lg">
                <h3 className="font-semibold text-lg mb-4 flex items-center">
                  <User className="mr-2" />
                  User Information
                </h3>
                <div className="space-y-2 text-sm">
                  <p><strong>Username:</strong> {user?.username}</p>
                  <p><strong>Role:</strong> {user?.role}</p>
                  <p><strong>User ID:</strong> {user?.id}</p>
                </div>

                <div className="mt-6 p-4 bg-blue-100 rounded-lg border border-blue-300">
                  <div className="flex items-start">
                    <AlertCircle className="text-blue-600 mr-3 flex-shrink-0" size={24} />
                    <div>
                      <h4 className="font-semibold text-blue-900">Welcome to AgroGuide!</h4>
                      <p className="text-sm text-blue-800 mt-1">
                        Click on the cards above to browse lands, machines, products, or use AI tools.
                        This is your central hub for managing all your farming activities.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === 'lands' && (
              <div className="p-6 bg-white border rounded-lg">
                <h3 className="font-semibold text-lg mb-4">🌾 Browse Available Lands</h3>
                <p className="text-gray-600 mb-4">Browse and request agricultural land for rent from land owners.</p>
                <button 
                  onClick={() => navigate('/farmer/browse-lands')}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Browse Lands
                </button>
              </div>
            )}

            {activeSection === 'machines' && (
              <div className="p-6 bg-white border rounded-lg">
                <h3 className="font-semibold text-lg mb-4">🚜 Rent Machines</h3>
                <p className="text-gray-600 mb-4">Feature coming soon! You'll be able to browse and rent farming equipment.</p>
                <button onClick={() => navigate('/farmer/browse-machines')} className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  Browse Machines
                </button>
              </div>
            )}

            {activeSection === 'marketplace' && (
              <div className="p-6 bg-white border rounded-lg">
                <h3 className="font-semibold text-lg mb-4">🛒 Seeds & Pesticides Marketplace</h3>
                
                {products.length === 0 ? (
                  <p className="text-gray-600">No products available at the moment.</p>
                ) : (
                  <ul className="space-y-4">
                    {products.map((product) => (
                      <li key={product.id}>
                        <div className="border p-4 rounded-lg hover:shadow-md transition-shadow">
                          <div className="flex justify-between items-start">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold text-lg">{product.name}</h4>
                                <span className={`px-2 py-1 rounded text-xs font-medium ${
                                  product.category === 'seeds' 
                                    ? 'bg-green-100 text-green-800' 
                                    : 'bg-blue-100 text-blue-800'
                                }`}>
                                  {product.category}
                                </span>
                              </div>
                              <p className="text-gray-600 mb-2">{product.description}</p>
                              <div className="flex gap-4 text-sm">
                                <p className="font-semibold text-green-600">Price: ₹{product.price}</p>
                                <p className="text-gray-600">Available: {product.quantity} units</p>
                              </div>
                              {product.contact_mobile && (
                                <p className="text-sm text-gray-500 mt-1">
                                  Contact: {product.contact_mobile}
                                </p>
                              )}
                            </div>
                            <button 
                              onClick={() => handleOrderProduct(product)}
                              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                            >
                              <ShoppingCart className="w-4 h-4" />
                              Order Now
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}

            {activeSection === 'crops' && (
              <div className="p-6 bg-white border rounded-lg">
                <h3 className="font-semibold text-lg mb-4">🌽 My Crops</h3>
                <p className="text-gray-600 mb-4">Feature coming soon! You'll be able to list your crops for sale.</p>
                <button className="px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700">
                  List Crop
                </button>
              </div>
            )}

            {activeSection === 'ai-tools' && (
              <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border rounded-lg">
                <h3 className="font-semibold text-lg mb-4">🧠 AI Disease Diagnosis</h3>
                <p className="text-gray-600 mb-4">Upload a plant leaf image to diagnose diseases using AI.</p>
                <button 
                  onClick={() => navigate('/farmer/disease-diagnosis')}
                  className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700"
                >
                  Start Diagnosis
                </button>
              </div>
            )}

            {activeSection === 'crop-guide' && (
              <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border rounded-lg">
                <h3 className="font-semibold text-lg mb-4">📋 Crop Guide</h3>
                <p className="text-gray-600 mb-4">Get AI-powered crop recommendations based on your soil data.</p>
                <button 
                  onClick={() => navigate('/farmer/crop-guide')}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Get Recommendations
                </button>
              </div>
            )}

            {activeSection === 'my-orders' && (
              <div className="p-6 bg-white border rounded-lg">
                <h3 className="font-semibold text-lg mb-4">📦 My Orders</h3>
                <p className="text-gray-600 mb-4">View your order history and track deliveries.</p>
                <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                  View Orders
                </button>
              </div>
            )}

            {activeSection === 'tutorials' && (
              <div className="p-6 bg-white border rounded-lg">
                <div className="flex items-center gap-3 mb-6">
                  <Youtube className="text-red-600" size={32} />
                  <div>
                    <h3 className="font-semibold text-2xl">Farming Video Tutorials</h3>
                    <p className="text-gray-600 text-sm">Step-by-step farming guides and best practices</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {farmingTutorials.map((tutorial) => (
                    <motion.div
                      key={tutorial.id}
                      whileHover={{ scale: 1.02 }}
                      className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl transition-all duration-300 cursor-pointer"
                      onClick={() => handleWatchVideo(tutorial.videoId)}
                    >
                      <div className="relative group">
                        <img
                          src={`https://img.youtube.com/vi/${tutorial.videoId}/maxresdefault.jpg`}
                          alt={tutorial.title}
                          className="w-full h-48 object-cover"
                          onError={(e) => {
                            e.target.src = `https://img.youtube.com/vi/${tutorial.videoId}/hqdefault.jpg`;
                          }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-70 group-hover:opacity-90 transition-opacity flex items-center justify-center">
                          <motion.div
                            whileHover={{ scale: 1.2 }}
                            className="bg-red-600 rounded-full p-4 shadow-lg"
                          >
                            <PlayCircle className="text-white" size={40} />
                          </motion.div>
                        </div>
                        <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
                          <Youtube size={14} />
                          Video
                        </div>
                        <div className="absolute bottom-3 left-3 right-3">
                          <span className="inline-block text-xs font-bold text-white bg-red-600 px-3 py-1 rounded-full">
                            {tutorial.category}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h4 className="font-bold text-lg mb-2 text-gray-800 hover:text-red-600 transition-colors line-clamp-2">
                          {tutorial.title}
                        </h4>
                        <p className="text-sm text-gray-600 line-clamp-3 mb-3">
                          {tutorial.description}
                        </p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleWatchVideo(tutorial.videoId);
                          }}
                          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-gradient-to-r from-red-600 to-red-700 text-white rounded-lg hover:from-red-700 hover:to-red-800 transition-all shadow-md hover:shadow-lg"
                        >
                          <PlayCircle size={18} />
                          Watch Tutorial
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 p-6 bg-gradient-to-r from-red-50 to-pink-50 rounded-xl border border-red-200">
                  <div className="flex items-start gap-4">
                    <AlertCircle className="text-red-600 flex-shrink-0" size={24} />
                    <div>
                      <h4 className="font-bold text-red-900 mb-2">More Tutorials Coming Soon!</h4>
                      <p className="text-sm text-red-800">
                        We're constantly adding new video tutorials covering various farming topics including:
                        <strong> Crop Rotation, Seasonal Farming, Post-Harvest Management, Marketing Strategies,</strong> and more.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>

      {/* Order Modal */}
      <AnimatePresence>
        {showOrderModal && selectedProduct && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-2xl font-bold text-gray-800">Place Order</h3>
                <button
                  onClick={() => setShowOrderModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="mb-6">
                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <h4 className="font-semibold text-lg mb-2">{selectedProduct.name}</h4>
                  <p className="text-gray-600 text-sm mb-2">{selectedProduct.description}</p>
                  <p className="text-green-600 font-bold text-lg">₹{selectedProduct.price} per unit</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-700 font-semibold mb-2">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min="1"
                      max={selectedProduct.quantity}
                      value={orderQuantity}
                      onChange={(e) => setOrderQuantity(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <p className="text-sm text-gray-500 mt-1">
                      Available: {selectedProduct.quantity} units
                    </p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex justify-between items-center text-lg">
                      <span className="font-semibold text-gray-700">Total Amount:</span>
                      <span className="font-bold text-blue-600">
                        ₹{(selectedProduct.price * orderQuantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {orderError && (
                <div className="mb-4 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  {orderError}
                </div>
              )}

              {orderSuccess && (
                <div className="mb-4 bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center gap-2">
                  <Check className="w-5 h-5" />
                  {orderSuccess}
                </div>
              )}

              <div className="flex gap-3">
                <button
                  onClick={() => setShowOrderModal(false)}
                  className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmitOrder}
                  disabled={orderLoading || !orderQuantity || orderQuantity < 1 || orderQuantity > selectedProduct.quantity}
                  className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {orderLoading ? 'Placing Order...' : 'Place Order'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FarmerDashboard;
