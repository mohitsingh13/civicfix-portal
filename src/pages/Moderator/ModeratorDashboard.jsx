import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../services/supabaseClient';
import { LayoutDashboard, Check, X, Send, AlertCircle } from 'lucide-react';

const ModeratorDashboard = () => {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAction, setSelectedAction] = useState(null); // { id, type: 'accept' | 'reject' }

  // 1. Fetch data from Supabase
  const fetchComplaints = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('status', 'pending')
      .order('created_at', { ascending: false });

    if (!error) setComplaints(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  // 2. Handle the Decision Logic
  const handleDecision = async (id, status, extraData = {}) => {
    const { error } = await supabase
      .from('complaints')
      .update({ status, ...extraData })
      .eq('id', id);

    if (!error) {
      setSelectedAction(null);
      fetchComplaints(); // Refresh the list
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-black text-slate-900 flex items-center gap-3">
              <LayoutDashboard className="text-blue-600" /> civicfix Control Room
            </h1>
            <p className="text-slate-500 font-medium">Review and delegate incoming citizen grievances</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Pending Tasks</span>
            <p className="text-xl font-black text-blue-600">{complaints.length}</p>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-4xl shadow-xl shadow-blue-900/5 border border-slate-200 overflow-hidden">
        <div className="w-full overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">ID & Citizen</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Subject</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase">Ward</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-400 uppercase text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr><td colSpan="4" className="p-10 text-center text-slate-400">Loading grievances...</td></tr>
              ) : complaints.length === 0 ? (
                <tr><td colSpan="4" className="p-10 text-center text-slate-400">No pending grievances found.</td></tr>
              ) : complaints.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-6">
                    <p className="font-black text-blue-900">{item.tracking_id}</p>
                    <p className="text-sm text-slate-500 font-medium">{item.citizen_name}</p>
                  </td>
                  <td className="px-6 py-6 font-bold text-slate-700">{item.subject}</td>
                  <td className="px-6 py-6 font-medium text-slate-500">Ward {item.ward_no}</td>
                  <td className="px-6 py-6 text-right space-x-2">
                    <button 
                      onClick={() => setSelectedAction({ id: item.id, type: 'reject' })}
                      className="p-3 text-red-500 hover:bg-red-50 rounded-xl transition-colors"
                    >
                      <X size={20} />
                    </button>
                    <button 
                      onClick={() => setSelectedAction({ id: item.id, type: 'accept' })}
                      className="bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 float-right"
                    >
                      Action <Check size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        </div>
      </div>

      {/* Action Modal (Accept/Reject) */}
      <AnimatePresence>
        {selectedAction && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-100 flex items-center justify-center p-6">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[2.5rem] p-10 max-w-md w-full shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                {selectedAction.type === 'accept' ? 'Forward Grievance' : 'Reject Grievance'}
              </h3>
              <p className="text-slate-500 mb-6">Process tracking ID: <span className="font-bold text-blue-600">
                {complaints.find(c => c.id === selectedAction.id)?.tracking_id}
              </span></p>

              {selectedAction.type === 'accept' ? (
                <div className="space-y-4">
                  <label className="text-sm font-bold text-slate-700">Select Department</label>
                  <select id="deptSelect" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 outline-none">
                    <option value="Engineering">Engineering Department</option>
                    <option value="Sanitation">Sanitation Department</option>
                    <option value="Revenue">Revenue Department</option>
                  </select>
                  <button 
                    onClick={() => handleDecision(selectedAction.id, 'forwarded', { assigned_team: document.getElementById('deptSelect').value })}
                    className="w-full bg-blue-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2"
                  >
                    Confirm Forwarding <Send size={18} />
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <label className="text-sm font-bold text-slate-700">Reason for Rejection</label>
                  <textarea id="rejectReason" placeholder="Why is this being rejected?" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-4 outline-none resize-none" rows="3"></textarea>
                  <button 
                    onClick={() => handleDecision(selectedAction.id, 'rejected', { rejection_reason: document.getElementById('rejectReason').value })}
                    className="w-full bg-red-600 text-white font-bold py-4 rounded-2xl"
                  >
                    Reject Permanently
                  </button>
                </div>
              )}
              <button onClick={() => setSelectedAction(null)} className="w-full text-slate-400 font-bold mt-4 py-2 hover:text-slate-600 transition-colors">Cancel</button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ModeratorDashboard;