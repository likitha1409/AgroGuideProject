// src/components/dashboard/SellerDashboard.js - Seller Dashboard
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  ShoppingCart,
  Package,
  Plus,
  DollarSign,
  Users,
  TrendingUp,
  LogOut,
  Bell
} from 'lucide-react';
import MyProducts from '../features/seller/MyProducts';
import Orders from '../features/seller/Orders';

const SellerDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const menuItems = [
    { id: 'overview', icon: Home, label: 'Overview', color: 'text-blue-600' },
    { id: 'my-products', icon: Package, label: 'My Products', color: 'text-purple-600' },
    { id: 'orders', icon: ShoppingCart, label: 'Orders', color: 'text-green-600' },
    { id: 'add-product', icon: Plus, label: 'Add Product', color: 'text-orange-600' }
  ];

  const stats = [
    { label: 'Total Products', value: '24', icon: Package, color: 'bg-purple-500' },
    { label: 'Total Orders', value: '156', icon: ShoppingCart, color: 'bg-green-500' },
    { label: 'Revenue', value: '$8,420', icon: DollarSign, color: 'bg-blue-500' },
    { label: 'Growth', value: '+12%', icon: TrendingUp, color: 'bg-orange-500' }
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
                className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center"
              >
                <ShoppingCart className="text-white" size={20} />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Seller Portal</h1>
                <p className="text-sm text-gray-600">Welcome back, {user?.first_name || user?.username}!</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <motion.button whileHover={{ scale: 1.05 }} className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full" />
              </motion.button>
              <motion.button whileHover={{ scale: 1.05 }} onClick={logout} className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100">
                <LogOut size={16} />
                <span>Logout</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.header>

      <div className="flex">
        <motion.aside initial={{ x: -100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="w-64 bg-white shadow-lg h-screen sticky top-0">
          <div className="p-6">
            <nav className="space-y-2">
              {menuItems.map((item, index) => (
                <motion.button key={item.id} initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.02, x: 5 }} onClick={() => setActiveTab(item.id)} className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${ activeTab === item.id ? 'bg-gradient-to-r from-purple-50 to-pink-50 text-purple-700 border-l-4 border-purple-500 shadow-sm' : 'text-gray-600 hover:bg-gray-50' }`}>
                  <item.icon size={20} className={activeTab === item.id ? 'text-purple-600' : item.color} />
                  <span className="font-medium">{item.label}</span>
                </motion.button>
              ))}
            </nav>
          </div>
        </motion.aside>

        <main className="flex-1 p-6">
          <AnimatePresence mode="wait">
            {activeTab === 'overview' && (
              <motion.div key="overview" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="space-y-6">
                <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} whileHover={{ scale: 1.05, y: -5 }} className="bg-white rounded-xl shadow-lg p-6">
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
                {/* other overview sections... */}
              </motion.div>
            )}

            {activeTab === 'my-products' && (
              <motion.div key="my-products" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <MyProducts />
              </motion.div>
            )}

            {activeTab === 'orders' && (
              <motion.div key="orders" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                <Orders />
              </motion.div>
            )}

            {activeTab === 'add-product' && (
              <motion.div key="add-product" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="max-w-2xl">
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Add New Product</h2>
                {/* keep existing add product form or reuse MyProducts' add form */}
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