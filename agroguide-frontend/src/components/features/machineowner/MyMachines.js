import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { machineOwnerService, userService } from '../../../services/api';

const MyMachines = () => {
  const [machines, setMachines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', description: '', price_per_day: '', quantity: 1 });
  const [phone, setPhone] = useState('');

  useEffect(() => {
    fetchMachines();
  }, []);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const me = await userService.getProfile();
        if (mounted) setPhone(me.phone_number || '');
      } catch (e) {
        // ignore
      }
    })();
    return () => { mounted = false; };
  }, []);

  const fetchMachines = async () => {
    try {
      setLoading(true);
      const data = await machineOwnerService.getMyMachines();
      const items = Array.isArray(data) ? data : data.results || [];
      setMachines(items);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      // Ensure numeric values are properly typed before sending to API
      const payload = {
        name: formData.name,
        description: formData.description,
        price_per_day: formData.price_per_day === '' ? 0 : parseFloat(formData.price_per_day),
        quantity: formData.quantity === '' ? 1 : parseInt(formData.quantity, 10),
      };
      await machineOwnerService.createMachine(payload);
      // optionally save owner phone as part of same action
      try {
        await userService.updateProfile({ phone_number: phone });
      } catch (e) {
        // ignore profile save errors
      }
      setFormData({ name: '', description: '', price_per_day: 0, quantity: 1 });
      fetchMachines();
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this machine?')) return;
    try {
      await machineOwnerService.deleteMachine(id);
      fetchMachines();
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">My Machines</h2>

  {/* Anchor for Available machines (so dashboard can scroll here) */}
      <div id="available-machines" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {machines.map((m, idx) => (
          <motion.div id={`machine-card-${m.id || idx}`} data-quantity={m.quantity ?? 0} key={m.id || idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }} whileHover={{ y: -4, boxShadow: '0 8px 20px rgba(0,0,0,0.08)' }} className="p-4 border rounded-lg bg-white">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">{m.name || 'Untitled'}</h3>
                <p className="text-sm text-gray-600 mt-1">{m.description || 'No description provided.'}</p>
                <p className="mt-2 text-sm text-gray-700">Price: <span className="font-bold">₹{m.price_per_day ?? '0'}</span> / day</p>
                <p className="text-sm text-gray-700">Available quantity: <span className="font-medium">{m.quantity ?? 0}</span></p>
                {m.owner?.phone_number && (
                  <p className="text-sm text-gray-600 mt-1">Owner contact: {m.owner.phone_number}</p>
                )}
              </div>
              <div>
                <button className="text-red-600 hover:underline" onClick={() => handleDelete(m.id)}>Delete</button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

  <motion.div id="add-machine-form" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }} className="max-w-md bg-white p-6 rounded-lg shadow">
        <h3 className="font-semibold mb-4">Add Machine</h3>
        <form onSubmit={handleCreate} className="space-y-3">
          <div>
            <label className="text-sm text-gray-700">Name</label>
            <input value={formData.name} onChange={e=>setFormData({...formData, name:e.target.value})} placeholder="e.g. Tractor Model X" className="border rounded px-3 py-2 w-full mt-1" />
          </div>

          <div>
            <label className="text-sm text-gray-700">Description</label>
            <textarea value={formData.description} onChange={e=>setFormData({...formData, description:e.target.value})} placeholder="Short description" className="border rounded px-3 py-2 w-full mt-1" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-sm text-gray-700">Price per day (₹)</label>
              <input type="number" step="0.01" value={formData.price_per_day} onChange={e=>setFormData({...formData, price_per_day: e.target.value})} placeholder="0.00" className="border rounded px-3 py-2 w-full mt-1" />
            </div>
            <div>
              <label className="text-sm text-gray-700">Quantity</label>
              <input type="number" min={1} value={formData.quantity} onChange={e=>setFormData({...formData, quantity: e.target.value})} placeholder="1" className="border rounded px-3 py-2 w-full mt-1" />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-700">Owner contact (optional)</label>
            <input className="border rounded px-3 py-2 w-full mt-1 mb-3" placeholder="Phone number" value={phone} onChange={e=>setPhone(e.target.value)} />
            <button className="w-full bg-orange-600 text-white py-2 rounded hover:bg-orange-700 transition" type="submit">Add Machine</button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default MyMachines;
