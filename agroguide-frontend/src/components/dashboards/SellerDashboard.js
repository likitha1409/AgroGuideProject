// src/components/dashboards/SellerDashboard.js
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, LogOut, Package, Plus, ShoppingCart, TrendingUp, DollarSign, CheckCircle } from 'lucide-react';
import MyProducts from '../features/seller/MyProducts';
import PendingProducts from '../features/seller/PendingProducts';
import Orders from '../features/seller/Orders';
import { sellerService } from '../../services/api';

const SellerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalProducts: 0,
    approvedProducts: 0,
    pendingProducts: 0,
    totalOrders: 0,
    revenue: 0,
    loading: true
  });

  const handleLogout = async () => { await logout(); navigate('/login'); };

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      // Fetch products
      const productsData = await sellerService.getMyProducts();
      const products = Array.isArray(productsData) ? productsData : (productsData.results || []);
      const approved = products.filter(p => p.status === 'approved').length;
      const pending = products.filter(p => p.status === 'pending').length;

      // Fetch orders
      const ordersData = await sellerService.getMyOrders();
      const orders = Array.isArray(ordersData) ? ordersData : (ordersData.results || []);
      
      // Calculate revenue (sum of all order total_price)
      const totalRevenue = orders.reduce((sum, order) => {
        return sum + (parseFloat(order.total_price) || 0);
      }, 0);

      setStats({
        totalProducts: products.length,
        approvedProducts: approved,
        pendingProducts: pending,
        totalOrders: orders.length,
        revenue: totalRevenue,
        loading: false
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
      setStats(prev => ({ ...prev, loading: false }));
    }
  };

  const menuItems = [
    { id: 'overview', label: 'Overview', icon: ShoppingBag },
    { id: 'crop-marketplace', label: 'Crop Marketplace', icon: ShoppingCart },
    { id: 'my-products', label: 'My Products', icon: Package },
    { id: 'pending-products', label: 'Pending Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'add-product', label: 'Add Product', icon: Plus }
  ];

  const statVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { staggerChildren: 0.08 } }
  };

  const cardVariant = { hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50">
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3">
            <ShoppingBag className="text-purple-600" size={32} />
            <div>
              <h1 className="text-2xl font-bold text-gray-800">Seller Dashboard</h1>
              <p className="text-sm text-gray-600">Welcome, {user?.first_name || user?.username}!</p>
            </div>
          </div>
          <button onClick={handleLogout} className="flex items-center space-x-2 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition">
            <LogOut size={18} /> <span>Logout</span>
          </button>
        </div>
      </div>

      <div className="flex max-w-7xl mx-auto px-4 py-8">
        <aside className="w-64 mr-6">
          <div className="bg-white rounded-lg shadow p-4 sticky top-6">
            <h3 className="font-semibold mb-3">Menu</h3>
            <div className="space-y-2">
              {menuItems.map(item => (
                <motion.button key={item.id} onClick={() => {
                  if (item.id === 'crop-marketplace') {
                    navigate('/seller/crop-marketplace');
                  } else {
                    setActiveTab(item.id);
                  }
                }} whileHover={{ x: 6 }} whileTap={{ scale: 0.98 }} className={`w-full flex items-center space-x-2 px-3 py-2 rounded ${activeTab===item.id? 'bg-purple-50 text-purple-700':'text-gray-600 hover:bg-gray-50'}`}>
                  <item.icon size={16} />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </div>
          </div>
          <div className="mt-4 bg-white rounded-lg shadow p-4">
            <h4 className="font-semibold">User Info</h4>
            <p className="text-sm text-gray-600 mt-2"><strong>Username:</strong> {user?.username}</p>
            <p className="text-sm text-gray-600"><strong>Role:</strong> {user?.role}</p>
          </div>
        </aside>

        <main className="flex-1">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div key="overview" initial="hidden" animate="show" exit={{ opacity: 0, y: -12 }} className="space-y-6">
                {/* Header */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                    Seller Dashboard
                  </h2>
                  <p className="text-gray-600">Manage your products and orders here</p>
                </div>

                {/* Stats Cards */}
                <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-6" variants={statVariants} initial="hidden" animate="show">
                  {/* Total Products Card */}
                  <motion.div 
                    variants={cardVariant}
                    whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-purple-100 cursor-pointer"
                    onClick={() => setActiveTab('my-products')}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-gradient-to-br from-purple-500 to-purple-600 p-3 rounded-xl">
                        <Package className="text-white" size={24} />
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="bg-purple-100 text-purple-600 px-3 py-1 rounded-full text-xs font-bold"
                      >
                        Total
                      </motion.div>
                    </div>
                    <h3 className="text-gray-600 text-sm font-medium mb-1">Total Products</h3>
                    {stats.loading ? (
                      <div className="h-10 bg-gray-200 animate-pulse rounded"></div>
                    ) : (
                      <motion.p 
                        className="text-4xl font-bold text-gray-800"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200 }}
                      >
                        {stats.totalProducts}
                      </motion.p>
                    )}
                    <div className="mt-3 flex items-center justify-between text-xs">
                      <span className="text-green-600">✓ {stats.approvedProducts} Approved</span>
                      <span className="text-yellow-600">⏱ {stats.pendingProducts} Pending</span>
                    </div>
                  </motion.div>

                  {/* Orders Card */}
                  <motion.div 
                    variants={cardVariant}
                    whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-green-100 cursor-pointer"
                    onClick={() => setActiveTab('orders')}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl">
                        <ShoppingCart className="text-white" size={24} />
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                        className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold"
                      >
                        Orders
                      </motion.div>
                    </div>
                    <h3 className="text-gray-600 text-sm font-medium mb-1">Total Orders</h3>
                    {stats.loading ? (
                      <div className="h-10 bg-gray-200 animate-pulse rounded"></div>
                    ) : (
                      <motion.p 
                        className="text-4xl font-bold text-green-600"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      >
                        {stats.totalOrders}
                      </motion.p>
                    )}
                    <p className="text-xs text-gray-500 mt-3">Click to view all orders</p>
                  </motion.div>

                  {/* Revenue Card */}
                  <motion.div 
                    variants={cardVariant}
                    whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
                    className="bg-white rounded-2xl shadow-lg p-6 border border-blue-100"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="bg-gradient-to-br from-blue-500 to-cyan-600 p-3 rounded-xl">
                        <DollarSign className="text-white" size={24} />
                      </div>
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                        className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold"
                      >
                        ₹
                      </motion.div>
                    </div>
                    <h3 className="text-gray-600 text-sm font-medium mb-1">Total Revenue</h3>
                    {stats.loading ? (
                      <div className="h-10 bg-gray-200 animate-pulse rounded"></div>
                    ) : (
                      <motion.p 
                        className="text-4xl font-bold text-blue-600"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                      >
                        ₹{stats.revenue.toFixed(2)}
                      </motion.p>
                    )}
                    <p className="text-xs text-gray-500 mt-3">From all completed orders</p>
                  </motion.div>
                </motion.div>

                {/* Quick Actions */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(147, 51, 234, 0.3)" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab('add-product')}
                      className="flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-xl font-semibold shadow-lg"
                    >
                      <Plus size={20} />
                      <span>Add New Product</span>
                    </motion.button>
                    
                    <motion.button
                      whileHover={{ scale: 1.02, boxShadow: "0 10px 30px rgba(234, 88, 12, 0.3)" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setActiveTab('pending-products')}
                      className="flex items-center justify-center space-x-3 p-4 bg-gradient-to-r from-orange-500 to-amber-600 text-white rounded-xl font-semibold shadow-lg"
                    >
                      <Package size={20} />
                      <span>View Pending ({stats.pendingProducts})</span>
                    </motion.button>
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold">Overview Summary</h3>
                    <TrendingUp className="text-green-500" size={24} />
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="text-purple-600" size={20} />
                        <span className="font-medium text-gray-700">Products Listed</span>
                      </div>
                      <span className="font-bold text-purple-600">{stats.totalProducts}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="text-green-600" size={20} />
                        <span className="font-medium text-gray-700">Approved Products</span>
                      </div>
                      <span className="font-bold text-green-600">{stats.approvedProducts}</span>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="text-yellow-600" size={20} />
                        <span className="font-medium text-gray-700">Awaiting Approval</span>
                      </div>
                      <span className="font-bold text-yellow-600">{stats.pendingProducts}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'my-products' && (
              <motion.div key="my-products" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <MyProducts />
              </motion.div>
            )}

            {activeTab === 'pending-products' && (
              <motion.div key="pending-products" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <PendingProducts />
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div key="orders" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <Orders />
              </motion.div>
            )}

            {activeTab === 'add-product' && (
              <motion.div key="add-product" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }}>
                <h2 className="text-2xl font-bold mb-4">Add Product</h2>
                <MyProducts />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default SellerDashboard;
