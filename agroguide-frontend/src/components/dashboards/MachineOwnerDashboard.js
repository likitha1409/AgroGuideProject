// src/components/dashboards/MachineOwnerDashboard.js
import React, { useEffect, useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Tractor, LogOut, Settings, CheckCircle, Clock, TrendingUp } from 'lucide-react';
import MyMachines from '../features/machineowner/MyMachines';
import MachineRequests from '../features/machineowner/MachineRequests';
import { machineOwnerService } from '../../services/api';

const MachineOwnerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const [totalMachines, setTotalMachines] = useState(0);
  const [availableQuantity, setAvailableQuantity] = useState(0);
  const [pendingRequests, setPendingRequests] = useState(0);
  const myMachinesRef = React.useRef(null);
  const requestsRef = React.useRef(null);

  // scroll to an element (accepts a ref or an element id string) and briefly highlight it
  const scrollAndHighlight = (refOrId) => {
    let el = null;
    if (!refOrId) return;
    if (typeof refOrId === 'string') {
      el = document.getElementById(refOrId);
    } else {
      el = refOrId.current;
    }
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    try {
      el.classList.add('ring-4', 'ring-indigo-200');
      // remove highlight after a short delay
      setTimeout(() => {
        el.classList.remove('ring-4', 'ring-indigo-200');
      }, 1400);
    } catch (e) {
      // if classList unavailable, ignore
    }
  };

  useEffect(() => {
    let mounted = true;
    const loadStats = async () => {
      try {
        const mdata = await machineOwnerService.getMyMachines();
        const machines = Array.isArray(mdata) ? mdata : (mdata.results || []);
        const total = machines.length;
        const available = machines.reduce((s, it) => s + (Number(it.quantity) || 0), 0);

        const rdata = await machineOwnerService.getMyMachineRequests();
        const requests = Array.isArray(rdata) ? rdata : (rdata.results || []);
        const pending = requests.filter(r => r.status === 'pending').length;

        if (!mounted) return;
        setTotalMachines(total);
        setAvailableQuantity(available);
        setPendingRequests(pending);
        // phone/profile loading handled inside the MyMachines component
      } catch (e) {
        console.error('Failed to load machine dashboard stats', e);
      }
    };
    loadStats();
    return () => { mounted = false; };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Enhanced Header */}
      <motion.div 
        className="bg-white shadow-lg border-b border-orange-100"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5">
          <div className="flex justify-between items-center">
            <motion.div 
              className="flex items-center space-x-4"
              whileHover={{ scale: 1.02 }}
            >
              <motion.div
                className="bg-gradient-to-br from-orange-500 to-amber-600 p-3 rounded-xl shadow-lg"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
              >
                <Tractor className="text-white" size={32} />
              </motion.div>
              <div>
                <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-600 to-amber-600 bg-clip-text text-transparent">
                  Machine Owner Dashboard
                </h1>
                <p className="text-gray-600">Welcome, <span className="font-semibold text-orange-600">{user?.username}</span>!</p>
              </div>
            </motion.div>
            
            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-2 text-gray-600 hover:bg-orange-50 rounded-lg transition"
              >
                <Settings size={24} />
              </motion.button>
              <motion.button
                onClick={handleLogout}
                whileHover={{ scale: 1.05, boxShadow: "0 10px 25px rgba(239, 68, 68, 0.3)" }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center space-x-2 px-5 py-2.5 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition"
              >
                <LogOut size={20} />
                <span>Logout</span>
              </motion.button>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-orange-100 cursor-pointer"
            onClick={() => scrollAndHighlight(myMachinesRef)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-3 rounded-xl">
                <Tractor className="text-white" size={24} />
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs font-bold"
              >
                Total
              </motion.div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Total Machines</h3>
            <motion.p 
              className="text-4xl font-bold text-gray-800"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              {totalMachines}
            </motion.p>
            <p className="text-xs text-gray-500 mt-2">Click to view machines</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-green-100 cursor-pointer"
            onClick={() => {
              const nodes = Array.from(document.querySelectorAll('[id^="machine-card-"]'));
              const avail = nodes.find(n => parseInt(n.getAttribute('data-quantity')||'0',10) > 0);
              if (avail) return scrollAndHighlight({ current: avail });
              return scrollAndHighlight('add-machine-form');
            }}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-3 rounded-xl">
                <CheckCircle className="text-white" size={24} />
              </div>
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold"
              >
                Ready
              </motion.div>
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Available Units</h3>
            <motion.p 
              className="text-4xl font-bold text-green-600"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            >
              {availableQuantity}
            </motion.p>
            <p className="text-xs text-gray-500 mt-2">Ready for rental</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -8, boxShadow: "0 20px 40px rgba(0,0,0,0.1)" }}
            className="bg-white rounded-2xl shadow-lg p-6 border border-yellow-100 cursor-pointer"
            onClick={() => scrollAndHighlight(requestsRef)}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="bg-gradient-to-br from-yellow-500 to-orange-600 p-3 rounded-xl">
                <Clock className="text-white" size={24} />
              </div>
              {pendingRequests > 0 && (
                <motion.div
                  animate={{ scale: [1, 1.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold"
                >
                  {pendingRequests} New
                </motion.div>
              )}
            </div>
            <h3 className="text-gray-600 text-sm font-medium mb-1">Pending Requests</h3>
            <motion.p 
              className="text-4xl font-bold text-orange-600"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            >
              {pendingRequests}
            </motion.p>
            <p className="text-xs text-gray-500 mt-2">Awaiting your response</p>
          </motion.div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Machines Section */}
          <motion.div
            ref={myMachinesRef}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-orange-100"
          >
            <div className="bg-gradient-to-r from-orange-500 to-amber-600 p-6">
              <div className="flex items-center space-x-3">
                <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                  <Tractor className="text-white" size={24} />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">My Machines</h3>
                  <p className="text-orange-100 text-sm">Manage your equipment inventory</p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-gradient-to-br from-orange-50 to-amber-50">
              <MyMachines />
            </div>
          </motion.div>

          {/* Machine Rental Requests Section */}
          <motion.div
            ref={requestsRef}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white rounded-2xl shadow-xl overflow-hidden border border-blue-100"
          >
            <div className="bg-gradient-to-r from-blue-500 to-cyan-600 p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="bg-white bg-opacity-20 p-2 rounded-lg">
                    <TrendingUp className="text-white" size={24} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white">Rental Requests</h3>
                    <p className="text-blue-100 text-sm">Review and manage bookings</p>
                  </div>
                </div>
                {pendingRequests > 0 && (
                  <motion.div
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                    className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold"
                  >
                    {pendingRequests} Pending
                  </motion.div>
                )}
              </div>
            </div>
            <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50">
              <MachineRequests />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MachineOwnerDashboard;
