import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { machineOwnerService } from '../../../services/api';
import { CheckCircle, XCircle } from 'lucide-react';

const MachineRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => { fetchRequests(); }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const data = await machineOwnerService.getMyMachineRequests();
      const items = Array.isArray(data) ? data : data.results || [];
      setRequests(items);
    } catch (e) {
      console.error(e);
    } finally { setLoading(false); }
  };

  const approve = async (id) => {
    try { setActionLoading(id); await machineOwnerService.approveMachineRequest(id); fetchRequests(); }
    catch(e){ console.error(e);} finally { setActionLoading(null); }
  };

  const reject = async (id) => {
    try {
      setActionLoading(id);
      const reason = window.prompt('Optional: provide a reason for rejection');
      await machineOwnerService.rejectMachineRequest(id, { rejection_reason: reason });
      fetchRequests();
    } catch (e) {
      console.error(e);
    } finally {
      setActionLoading(null);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Machine Rental Requests</h2>
      <div className="space-y-4">
        {requests.map((r, idx) => (
          <motion.div key={r.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.03 }} className="p-4 border rounded-lg bg-white">
            <div className="flex justify-between items-center">
              <div>
                <h4 className="font-semibold">Request #{r.id} - <span className={`capitalize ${r.status==='approved' ? 'text-green-600' : r.status==='rejected' ? 'text-red-600' : 'text-yellow-600'}`}>{r.status}</span></h4>
                <p className="text-sm">Machine: {r.machine?.name || r.machine_name}</p>
                <p className="text-sm">Owner: {r.machine?.owner?.username || r.machine_owner_name} {r.machine?.owner?.phone_number ? `(${r.machine.owner.phone_number})` : ''}</p>
                <p className="text-sm">Farmer: {r.farmer?.username || r.farmer_name}</p>
                <p className="text-sm">Days: {r.days_requested || r.days}</p>
                {r.status === 'rejected' && r.rejection_reason && (
                  <p className="text-sm text-red-600 mt-2">Rejection reason: {r.rejection_reason}</p>
                )}
              </div>
              {r.status === 'pending' && (
                <div className="flex space-x-2">
                  <button className="inline-flex items-center space-x-2 bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700 transition" onClick={()=>approve(r.id)} disabled={actionLoading===r.id}><CheckCircle/> <span>Approve</span></button>
                  <button className="inline-flex items-center space-x-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700 transition" onClick={()=>reject(r.id)} disabled={actionLoading===r.id}><XCircle/> <span>Reject</span></button>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default MachineRequests;
