// src/components/features/farmer/BrowseMachines.js
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tractor, ArrowLeft, CheckCircle, AlertCircle, Calendar } from 'lucide-react';
import { machineService } from '../../../services/api';
import { useNavigate } from 'react-router-dom';

const BrowseMachines = () => {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedMachine, setSelectedMachine] = useState(null);
  const [requestData, setRequestData] = useState({ days_requested: 1 });
  const [message, setMessage] = useState({ type: '', text: '' });
  const [rawResponse, setRawResponse] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchMachines();
  }, []);

  const fetchMachines = async () => {
    try {
      setLoading(true);
  const data = await machineService.getAllMachines();
  // capture raw response for debugging if needed
  setRawResponse(data);
  // Support either a plain array or a paginated response { results: [...] }
  const items = Array.isArray(data) ? data : data.results || [];
  setMachines(items);
    } catch (error) {
      console.error('Failed to load machines', error);
      setMessage({ type: 'error', text: 'Failed to load machines. Check Network or server.' });
    } finally {
      setLoading(false);
    }
  };

  const handleRequestMachine = async (machine) => {
    try {
      if (!requestData.days_requested || requestData.days_requested <= 0) {
        setMessage({ type: 'error', text: 'Please enter valid number of days' });
        return;
      }

      if (machine.quantity <= 0) {
        setMessage({ type: 'error', text: 'Machine not available' });
        return;
      }

      await machineService.createMachineRequest({
        machine: machine.id,
        days_requested: requestData.days_requested
      });

      setMessage({ type: 'success', text: 'Request sent successfully!' });
      setSelectedMachine(null);
      setRequestData({ days_requested: 1 });
      fetchMachines();
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.detail || 'Failed to send request' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 py-8 px-4">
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
              <h1 className="text-3xl font-bold text-gray-800">Browse Farming Machines</h1>
              <p className="text-gray-600">Rent agricultural equipment for your farm</p>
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

        {/* Machines Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {machines.map((machine) => (
            <motion.div
              key={machine.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.02 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden"
            >
              {/* Machine Image Placeholder */}
              <div className="h-48 bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                <Tractor size={64} className="text-white opacity-50" />
              </div>

              {/* Machine Details */}
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{machine.name}</h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    machine.quantity > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {machine.quantity > 0 ? `${machine.quantity} Available` : 'Not Available'}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{machine.description || 'No description available'}</p>

                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Price per Day:</span>
                    <span className="font-semibold text-blue-600">₹{machine.price_per_day}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>Owner:</span>
                    <span>{machine.owner?.username || 'N/A'}</span>
                  </div>
                </div>

                {/* Always show button, but disable if not available */}
                <button
                  onClick={() => machine.quantity > 0 && setSelectedMachine(machine)}
                  disabled={machine.quantity <= 0}
                  className={`w-full mt-4 py-2 rounded-lg transition font-semibold ${
                    machine.quantity > 0
                      ? 'bg-blue-600 text-white hover:bg-blue-700 cursor-pointer'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  {machine.quantity > 0 ? 'Rent Machine' : 'Not Available'}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {machines.length === 0 && (
          <div className="text-center py-16">
            <Tractor size={64} className="mx-auto text-gray-400 mb-4" />
            <p className="text-gray-600 text-lg">No machines available at the moment</p>
            {rawResponse && (
              <div className="mt-4 text-left max-w-2xl mx-auto bg-white p-4 rounded border">
                <h4 className="font-semibold mb-2">Raw API response (debug)</h4>
                <pre className="text-xs text-gray-700 overflow-auto max-h-48">{JSON.stringify(rawResponse, null, 2)}</pre>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Request Modal */}
      {selectedMachine && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-8 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold mb-4">Rent Machine</h2>
            <div className="mb-4">
              <p className="text-sm text-gray-600 mb-2"><strong>Machine:</strong> {selectedMachine.name}</p>
              <p className="text-sm text-gray-600 mb-2"><strong>Available Quantity:</strong> {selectedMachine.quantity}</p>
              <p className="text-sm text-gray-600 mb-4"><strong>Price per Day:</strong> ₹{selectedMachine.price_per_day}</p>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="inline mr-2" size={16} />
                Number of Days
              </label>
              <input
                type="number"
                min="1"
                value={requestData.days_requested}
                onChange={(e) => setRequestData({ days_requested: e.target.value })}
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                placeholder="Enter number of days"
              />
              <p className="text-xs text-gray-500 mt-1">
                Total Cost: ₹{(parseFloat(requestData.days_requested) * parseFloat(selectedMachine.price_per_day) || 0).toFixed(2)}
              </p>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={() => {
                  setSelectedMachine(null);
                  setRequestData({ days_requested: 1 });
                }}
                className="flex-1 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                onClick={() => handleRequestMachine(selectedMachine)}
                className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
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

export default BrowseMachines;
