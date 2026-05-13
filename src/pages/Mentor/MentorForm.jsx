import { useState } from 'react';
import { motion } from 'framer-motion';
import { ClipboardList, User, Phone, MapPin, FileText, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { supabase } from '../../services/supabaseClient';
import { generateGrievanceId } from '../../utils/generateId';

const MentorForm = () => {
  const [loading, setLoading] = useState(false);
  const [submittedId, setSubmittedId] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");
  
  const [formData, setFormData] = useState({
    citizen_name: '',
    mobile_number: '',
    ward_no: '',
    subject: '',
    description: ''
  });

  const subjects = [
    "Encroachment", "Illegal Construction", "Street Light Issue", 
    "Drainage Blockage", "Road Repair", "Water Supply", "Garbage Collection",
    "Park Maintenance", "Property Tax Query", "Stray Animals"
  ];

  const handleMobileChange = (e) => {
    const value = e.target.value;
    // REGEX: Allows only digits and limits length to 10
    if (/^\d*$/.test(value) && value.length <= 10) {
      setFormData({ ...formData, mobile_number: value });
      setErrorMsg(""); 
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (formData.mobile_number.length !== 10) {
      setErrorMsg("Mobile number must be exactly 10 digits.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    const trackingId = generateGrievanceId();

    // MAPPING DATA TO NEW SQL COLUMNS
    const { error } = await supabase
      .from('complaints')
      .insert([
        { 
          tracking_id: trackingId,
          citizen_name: formData.citizen_name,
          mobile_number: formData.mobile_number,
          ward_no: parseInt(formData.ward_no), // Convert string to number for SQL
          subject: formData.subject,
          description: formData.description,
          status: 'pending' 
        }
      ]);

    if (error) {
      console.error("Supabase Error:", error);
      setErrorMsg("Submission Failed: " + error.message);
    } else {
      setSubmittedId(trackingId);
    }
    setLoading(false);
  };

  if (submittedId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
        <motion.div initial={{scale: 0.9, opacity: 0}} animate={{scale: 1, opacity: 1}} className="bg-white p-12 rounded-[3rem] shadow-2xl text-center max-w-md border border-slate-100">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-2">Success!</h2>
          <p className="text-slate-500 mb-8 font-medium">Grievance has been registered officially.</p>
          <div className="bg-slate-50 p-6 rounded-2xl border-2 border-dashed border-slate-200 mb-8">
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Tracking ID</p>
            <p className="text-2xl font-black text-blue-900">{submittedId}</p>
          </div>
          <button onClick={() => window.location.reload()} className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all">Register Another</button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-6">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-4xl mx-auto bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-slate-200 overflow-hidden">
        
        <div className="bg-[#1e3a8a] p-10 text-white">
          <div className="flex items-center gap-4 mb-3">
            <div className="p-3 bg-white/10 rounded-2xl border border-white/20">
              <ClipboardList size={28} />
            </div>
            <h1 className="text-3xl font-bold tracking-tight">Grievance Entry</h1>
          </div>
          <p className="text-blue-200 font-medium ml-16">Operator Portal • civicfix-portal </p>
        </div>

        {errorMsg && (
          <div className="mx-10 mt-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-center gap-3 font-bold text-sm">
            <AlertCircle size={18} /> {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-10 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <User size={16} className="text-blue-600" /> Citizen Name
            </label>
            <input required type="text" placeholder="Full Name" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              onChange={(e) => setFormData({...formData, citizen_name: e.target.value})} />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <Phone size={16} className="text-blue-600" /> Mobile Number
            </label>
            <input 
              required 
              type="text" 
              value={formData.mobile_number}
              placeholder="10-digit number" 
              className={`w-full bg-slate-50 border ${errorMsg.includes('Mobile') ? 'border-red-300' : 'border-slate-200'} rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all`}
              onChange={handleMobileChange} 
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <MapPin size={16} className="text-blue-600" /> Ward Selection (1-100)
            </label>
            <select required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
              onChange={(e) => setFormData({...formData, ward_no: e.target.value})}>
              <option value="">Select Ward</option>
              {[...Array(100)].map((_, i) => <option key={i+1} value={i+1}>Ward {i+1}</option>)}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 flex items-center gap-2 px-1">
              <FileText size={16} className="text-blue-600" /> Subject Category
            </label>
            <select required className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
              onChange={(e) => setFormData({...formData, subject: e.target.value})}>
              <option value="">Select Subject</option>
              {subjects.map(sub => <option key={sub} value={sub}>{sub}</option>)}
            </select>
          </div>

          <div className="md:col-span-2 space-y-2">
            <label className="text-sm font-bold text-slate-700 px-1">Grievance Description</label>
            <textarea required rows="4" placeholder="Briefly explain the issue..." className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all resize-none"
              onChange={(e) => setFormData({...formData, description: e.target.value})} />
          </div>

          <div className="md:col-span-2 pt-4">
            <button type="submit" disabled={loading} className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-5 rounded-2xl transition-all shadow-xl shadow-blue-600/20 flex items-center justify-center gap-3 disabled:bg-blue-300">
              {loading ? "Registering..." : "Process Official Grievance"}
              <Send size={18} />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default MentorForm;