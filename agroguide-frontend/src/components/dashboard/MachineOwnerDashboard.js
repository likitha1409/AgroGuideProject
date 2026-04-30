// src/components/dashboard/MachineOwnerDashboard.js - Machine Owner Dashboard
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import {
  Home,
  Tractor,
  Plus,
  DollarSign,
  Users,
  Calendar,
  LogOut,
  Bell,
  Clock
} from 'lucide-react';

const MachineOwnerDashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');

  const menuItems = [
    { id: 'overview', icon: Home, label: 'Overview', color: 'text-blue-600' },
    { id: 'my-machines', icon: Tractor, label: 'My Machines', color: 'text-orange-600' },
    { id: 'requests', icon: Users, label: 'Rental Requests', color: 'text-green-600' },
    { id: 'add-machine', icon: Plus, label: 'Add Machine', color: 'text-purple-600' }
  ];

  const stats = [
    { label: 'Total Machines', value: '12', icon: Tractor, color: 'bg-orange-500' },
    { label: 'Active Rentals', value: '8', icon: Calendar, color: 'bg-green-500' },
    { label: 'Pending Requests', value: '3', icon: Clock, color: 'bg-yellow-500' },
    { label: 'Monthly Revenue', value: '$3,200', icon: DollarSign, color: 'bg-blue-500' }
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
                className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center"
              >
                <Tractor className="text-white" size={20} />
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold text-gray-800">Machine Owner Portal</h1>
                <p className="text-sm text-gray-600">Welcome back, {user?.first_name || user?.username}!</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="relative p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-full"
              >
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={logout}
                className="flex items-center space-x-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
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
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-orange-50 to-red-50 text-orange-700 border-l-4 border-orange-500 shadow-sm'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon size={20} className={activeTab === item.id ? 'text-orange-600' : item.color} />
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
                <h2 className="text-3xl font-bold text-gray-800">Dashboard Overview</h2>
                
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {stats.map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className="bg-white rounded-xl shadow-lg p-6"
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

                {/* My Machines Grid */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl shadow-lg p-6"
                >
                  <h3 className="text-xl font-bold text-gray-800 mb-6">My Machines</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                      { name: 'John Deere Tractor', price: '$120/day', status: 'Available', quantity: 2 },
                      { name: 'Harvester Combine', price: '$200/day', status: 'Rented', quantity: 1 },
                      { name: 'Plough Machine', price: '$80/day', status: 'Available', quantity: 3 }
                    ].map((machine, index) => (
                      <motion.div
                        key={machine.name}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ scale: 1.02 }}
                        className="border border-gray-200 rounded-xl p-4 hover:shadow-lg transition-all"
                      >
                        <div className="h-32 bg-gradient-to-br from-orange-400 to-red-500 rounded-lg mb-4 flex items-center justify-center">
                          <Tractor className="text-white" size={40} />
                        </div>
                        <h4 className="font-semibold text-gray-800 mb-2">{machine.name}</h4>
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-lg font-bold text-orange-600">{machine.price}</span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            machine.status === 'Available' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {machine.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">Quantity: {machine.quantity}</p>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* Add Machine Tab */}
            {activeTab === 'add-machine' && (
              <motion.div
                key="add-machine"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-2xl"
              >
                <h2 className="text-3xl font-bold text-gray-800 mb-6">Add New Machine</h2>
                
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-white rounded-xl shadow-lg p-8"
                >
                  <form className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Machine Name</label>
                      <input
                        type="text"
                        className="input-field"
                        placeholder="e.g., John Deere Tractor"
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Price per Day ($)</label>
                        <input
                          type="number"
                          className="input-field"
                          placeholder="e.g., 120"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Quantity Available</label>
                        <input
                          type="number"
                          className="input-field"
                          placeholder="e.g., 2"
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                      <textarea
                        rows={4}
                        className="input-field"
                        placeholder="Describe your machine specifications..."
                      />
                    </div>
                    
                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 transition-colors font-medium"
                    >
                      Add Machine
                    </motion.button>
                  </form>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default MachineOwnerDashboard;