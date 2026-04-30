// src/components/dashboard/FarmerDashboard.js - Comprehensive Farmer Dashboard
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { 
  landAPI, 
  machineAPI, 
  marketplaceAPI, 
  cropAPI
} from '../../services/api';
import {
  Home,
  Tractor,
  ShoppingCart,
  Wheat,
  Brain,
  MapPin,
  Bell,
  Search,
  Plus,
  Eye,
  Camera,
  FileText,
  LogOut,
  User
} from 'lucide-react';

const FarmerDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [data, setData] = useState({
    lands: [],
    machines: [],
    products: [],
    crops: [],
    myRequests: [],
    myOrders: [],
    notifications: []
  });

  // Load dashboard data
  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [landsRes, machinesRes, productsRes, cropsRes] = await Promise.all([
        landAPI.getLands(),
        machineAPI.getMachines(),
        marketplaceAPI.getProducts(),
        cropAPI.getAllCrops()
      ]);

      setData({
        lands: landsRes.data,
        machines: machinesRes.data,
        products: productsRes.data,
        crops: cropsRes.data,
        myRequests: [],
        myOrders: [],
        notifications: []
      });
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    }
  };

  const menuItems = [
    { id: 'overview', icon: Home, label: 'Overview', color: 'text-blue-600' },
    { id: 'land-rental', icon: MapPin, label: 'Land Rental', color: 'text-green-600' },
    { id: 'machine-rental', icon: Tractor, label: 'Machine Rental', color: 'text-orange-600' },
    { id: 'marketplace', icon: ShoppingCart, label: 'Marketplace', color: 'text-purple-600' },
    { id: 'my-crops', icon: Wheat, label: 'My Crops', color: 'text-yellow-600' },
    { id: 'ai-tools', icon: Brain, label: 'AI Tools', color: 'text-red-600' }
  ];

  const stats = [
    { label: 'Available Lands', value: data.lands.length, icon: MapPin, color: 'bg-green-500' },
    { label: 'Available Machines', value: data.machines.length, icon: Tractor, color: 'bg-orange-500' },
    { label: 'Products', value: data.products.length, icon: ShoppingCart, color: 'bg-purple-500' },
    { label: 'Crops Listed', value: data.crops.length, icon: Wheat, color: 'bg-yellow-500' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-white shadow-lg border-b border-gray-200"
      >
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                className="w-10 h-10 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center"
              >
                <Wheat className="text-white" size={20} />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">AgroGuide</h1>
                <p className="text-sm text-gray-600">Welcome back, {user?.first_name || user?.username}!</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full transition-colors"
              >
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </motion.button>
              
              <div className="flex items-center space-x-2">
                <User size={20} className="text-gray-600" />
                <span className="text-sm font-medium text-gray-700">{user?.role}</span>
              </div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={logout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
              >
                <LogOut size={16} />
                <span>Logout</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="flex">
        {/* Sidebar */}
        <motion.aside 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="w-64 bg-white shadow-lg h-screen sticky top-0"
        >
          <div className="p-6">
            <nav className="space-y-2">
              {menuItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02, x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-green-50 to-emerald-50 text-green-700 border-l-4 border-green-500 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-800'
                  }`}
                >
                  <item.icon size={20} className={activeTab === item.id ? 'text-green-600' : item.color} />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </nav>
          </div>
        </motion.aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          <AnimatePresence mode="wait">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Dashboard Overview</h2>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                          <p className="text-3xl font-bold text-gray-800 mt-2">{stat.value}</p>
                        </div>
                        <div className={`w-12 h-12 ${stat.color} rounded-full flex items-center justify-center`}>
                          <stat.icon className="text-white" size={24} />
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Quick Actions */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-white rounded-xl shadow-lg p-6 border border-gray-200"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { label: 'Rent Land', icon: MapPin, color: 'bg-green-500', tab: 'land-rental' },
                      { label: 'Rent Machine', icon: Tractor, color: 'bg-orange-500', tab: 'machine-rental' },
                      { label: 'Buy Seeds', icon: ShoppingCart, color: 'bg-purple-500', tab: 'marketplace' },
                      { label: 'AI Diagnosis', icon: Brain, color: 'bg-red-500', tab: 'ai-tools' }
                    ].map((action, index) => (
                      <motion.button
                        key={action.label}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setActiveTab(action.tab)}
                        className={`flex flex-col items-center p-4 ${action.color} text-white rounded-lg hover:opacity-90 transition-all duration-200 shadow-lg`}
                      >
                        <action.icon size={24} className="mb-2" />
                        <span className="text-sm font-medium">{action.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* Land Rental Tab */}
            {activeTab === 'land-rental' && (
              <motion.div
                key="land-rental"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-bold text-gray-800">Available Land for Rent</h2>
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                      <input
                        type="text"
                        placeholder="Search lands..."
                        className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {data.lands.map((land, index) => (
                    <motion.div
                      key={land.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden"
                    >
                      <div className="h-48 bg-gradient-to-br from-green-400 to-emerald-500 relative">
                        <div className="absolute inset-0 bg-black bg-opacity-20"></div>
                        <div className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-full px-3 py-1">
                          <span className="text-sm font-medium text-gray-800">{land.area_in_acres} acres</span>
                        </div>
                        <div className="absolute bottom-4 left-4 text-white">
                          <p className="text-lg font-bold">{land.location}</p>
                        </div>
                      </div>
                      
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <p className="text-sm text-gray-600">Price per acre</p>
                            <p className="text-2xl font-bold text-green-600">${land.price_per_acre}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-gray-600">Available</p>
                            <p className="text-lg font-semibold text-gray-800">{land.available_area} acres</p>
                          </div>
                        </div>
                        
                        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{land.description}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2 text-sm text-gray-500">
                            <User size={16} />
                            <span>{land.owner.username}</span>
                          </div>
                          
                          <div className="flex space-x-2">
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="px-3 py-1 text-sm text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition-colors"
                            >
                              <Eye size={16} className="inline mr-1" />
                              View
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.95 }}
                              className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                            >
                              <Plus size={16} className="inline mr-1" />
                              Request
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* AI Tools Tab */}
            {activeTab === 'ai-tools' && (
              <motion.div
                key="ai-tools"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <h2 className="text-3xl font-bold text-gray-800">AI-Powered Tools</h2>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Plant Disease Detection */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                        <Camera className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">Plant Disease Detection</h3>
                        <p className="text-gray-600">Upload plant images for AI diagnosis</p>
                      </div>
                    </div>
                    
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4 hover:border-red-400 transition-colors">
                      <Camera className="mx-auto text-gray-400 mb-3" size={48} />
                      <p className="text-gray-600 mb-2">Click to upload plant image</p>
                      <p className="text-sm text-gray-500">Supports PNG, JPG, JPEG</p>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600 transition-colors font-medium"
                    >
                      Analyze Plant
                    </motion.button>
                  </motion.div>

                  {/* Crop Recommendation */}
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    whileHover={{ scale: 1.02 }}
                    className="bg-white rounded-xl shadow-lg border border-gray-200 p-6"
                  >
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                        <FileText className="text-white" size={24} />
                      </div>
                      <div>
                        <h3 className="text-xl font-bold text-gray-800">Crop Recommendation</h3>
                        <p className="text-gray-600">Get AI-powered crop suggestions</p>
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Nitrogen (N)</label>
                          <input type="number" className="input-field" placeholder="e.g., 50" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Phosphorus (P)</label>
                          <input type="number" className="input-field" placeholder="e.g., 30" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Potassium (K)</label>
                          <input type="number" className="input-field" placeholder="e.g., 40" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">pH Level</label>
                          <input type="number" step="0.1" className="input-field" placeholder="e.g., 6.5" />
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Soil Type</label>
                        <select className="input-field">
                          <option value="">Select soil type</option>
                          <option value="alluvial">Alluvial</option>
                          <option value="black">Black</option>
                          <option value="red">Red</option>
                          <option value="laterite">Laterite</option>
                          <option value="desert">Desert</option>
                        </select>
                      </div>
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 transition-colors font-medium mt-4"
                    >
                      Get Recommendations
                    </motion.button>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default FarmerDashboard;