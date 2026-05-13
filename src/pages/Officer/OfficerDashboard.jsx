import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../services/supabaseClient';
import { HardHat, CheckCircle, MessageSquare, Send, Clock } from 'lucide-react';

const OfficerDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTask, setSelectedTask] = useState(null);
  const [remarks, setRemarks] = useState("");

  // For the demo, we assume the logged-in officer is from "Engineering"
  const officerDept = "Engineering";

  const fetchTasks = async () => {
    setLoading(true);
    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('status', 'forwarded')
      .eq('assigned_team', officerDept)
      .order('created_at', { ascending: false });

    if (!error) setTasks(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleResolve = async () => {
    if (!remarks) return alert("Please add resolution remarks");

    const { error } = await supabase
      .from('complaints')
      .update({ 
        status: 'resolved', 
        resolution_remarks: remarks 
      })
      .eq('id', selectedTask.id);

    if (!error) {
      setSelectedTask(null);
      setRemarks("");
      fetchTasks();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-orange-100 text-orange-600 rounded-lg">
                <HardHat size={24} />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Field Operations</h1>
            </div>
            <p className="text-slate-500 font-medium italic">Department: <span className="text-orange-600 font-bold">{officerDept}</span></p>
          </div>
        </div>

        {/* Task Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {loading ? (
            <p className="text-slate-400 font-medium">Loading assigned tasks...</p>
          ) : tasks.length === 0 ? (
            <div className="col-span-full bg-white border-2 border-dashed border-slate-200 rounded-4xl p-20 text-center">
              <CheckCircle className="mx-auto text-slate-200 mb-4" size={48} />
              <p className="text-slate-400 font-bold">All clear! No pending tasks for your department.</p>
            </div>
          ) : tasks.map((task) => (
            <motion.div 
              layoutId={task.id}
              key={task.id}
              className="bg-white rounded-3xl p-8 border border-slate-200 shadow-xl shadow-slate-900/5 hover:border-orange-500 transition-colors"
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-100 px-2 py-1 rounded">Assignee: {task.assigned_team}</span>
                  <h3 className="text-xl font-bold text-slate-800 mt-2">{task.subject}</h3>
                  <p className="text-blue-600 font-black text-sm">{task.tracking_id}</p>
                </div>
                <div className="flex items-center gap-1 text-slate-400 text-xs font-bold">
                  <Clock size={14} /> {new Date(task.created_at).toLocaleDateString()}
                </div>
              </div>

              <p className="text-slate-500 text-sm mb-8 line-clamp-3 leading-relaxed">
                {task.description}
              </p>

              <button 
                onClick={() => setSelectedTask(task)}
                className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-lg shadow-orange-500/20"
              >
                Mark as Resolved <CheckCircle size={18} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Resolution Modal */}
      <AnimatePresence>
        {selectedTask && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-100 flex items-center justify-center p-6">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-6">
                <MessageSquare className="text-orange-500" />
                <h3 className="text-2xl font-bold text-slate-900">Closing Report</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="text-sm font-bold text-slate-700 block mb-2">Resolution Remarks</label>
                  <textarea 
                    value={remarks}
                    onChange={(e) => setRemarks(e.target.value)}
                    placeholder="Describe the action taken (e.g., Road repaired near Circle A)..." 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-orange-500 transition-all resize-none" 
                    rows="4"
                  />
                </div>

                <button 
                  onClick={handleResolve}
                  className="w-full bg-green-600 text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-green-600/20"
                >
                  Confirm Resolution <Send size={18} />
                </button>
                
                <button 
                  onClick={() => setSelectedTask(null)}
                  className="w-full text-slate-400 font-bold py-2 hover:text-slate-600 transition-colors"
                >
                  Back to List
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default OfficerDashboard;