import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, 
  FilePlus, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle, 
  Loader2, 
  MapPin, 
  Clock, 
  AlertCircle 
} from 'lucide-react';
import { supabase } from '../services/supabaseClient';

const Home = () => {
  const [searchId, setSearchId] = useState("");
  const [trackingData, setTrackingData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleTrack = async (e) => {
    if (e) e.preventDefault();
    if (!searchId) return;

    setLoading(true);
    setError("");
    setTrackingData(null);

    try {
      const { data, error: fetchError } = await supabase
        .from('complaints')
        .select('*')
        .eq('tracking_id', searchId.trim())
        .single();

      if (fetchError || !data) {
        setError("Invalid ID. No record found for this tracking number.");
      } else {
        setTrackingData(data);
      }
    } catch (err) {
      setError("Database connection failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      className="min-h-screen bg-slate-50"
    >
      {/* SECTION 1: HERO */}
      <section className="bg-linear-to-br from-[#1e3a8a] via-[#1e40af] to-[#1e3a8a] text-white py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-blue-100 text-xs font-bold uppercase tracking-widest mb-8"
          >
            <ShieldCheck size={14} /> Official CivicFix Portal
          </motion.div>
          
          <motion.h1 
            className="text-5xl md:text-7xl font-black mb-8 tracking-tight leading-tight"
          >
            CivicFix <br/>
            <span className="text-blue-400 font-medium italic">Digital Bridge</span>
          </motion.h1>
        </div>
      </section>

      {/* SECTION 2: TRACKER CARD */}
      <div className="max-w-5xl mx-auto px-6 -mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 pb-20">
        <div className="lg:col-span-12 bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/10 p-10 border border-slate-200">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-blue-50 rounded-2xl text-blue-600">
              <Search size={28} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Track Grievance</h2>
              <p className="text-slate-500 font-medium">Monitor your resolution lifecycle</p>
            </div>
          </div>
          
          <form onSubmit={handleTrack} className="flex flex-col md:flex-row gap-4">
            <input 
              type="text" 
              value={searchId}
              onChange={(e) => setSearchId(e.target.value)}
              placeholder="Enter CF-2026-XXXX" 
              className="flex-1 bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
            />
            <button 
              type="submit"
              disabled={loading}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-4 rounded-2xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2 group disabled:bg-slate-400"
            >
              {loading ? <Loader2 className="animate-spin" size={18} /> : "Search"} 
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <AnimatePresence>
            {error && (
              <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-4 text-red-500 text-sm font-bold flex items-center gap-2 px-2">
                <AlertCircle size={16} /> {error}
              </motion.p>
            )}

            {trackingData && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-10 p-8 bg-slate-50 rounded-3xl border border-slate-200"
              >
                <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      trackingData.status === 'resolved' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                    }`}>
                      {trackingData.status}
                    </span>
                    <p className="text-xs font-bold text-slate-400">{trackingData.tracking_id}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-bold text-slate-800">{trackingData.subject}</h3>
                  <div className="flex items-center gap-1.5 text-sm font-bold text-slate-500">
                    <MapPin size={16} className="text-blue-500" /> Ward No. {trackingData.ward_no}
                  </div>

                  {/* DYNAMIC DEPARTMENT MESSAGES */}
                  {trackingData.resolution_remarks ? (
                    <div className="mt-6 p-5 bg-green-600 rounded-2xl text-white shadow-lg shadow-green-900/20">
                      <p className="text-[10px] font-black uppercase tracking-widest mb-1 opacity-80">Official Resolution</p>
                      <p className="font-medium italic">"{trackingData.resolution_remarks}"</p>
                    </div>
                  ) : (
                    <div className="mt-6 p-4 bg-white rounded-2xl border border-slate-200 text-slate-500 text-sm italic flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                      {trackingData.status === 'pending' && "Grievance received. Currently under review by the Moderator."}
                      {trackingData.status === 'forwarded' && "Forwarded to the Field Engineering Team for on-site inspection."}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <motion.div 
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="max-w-3xl mx-auto mt-8 p-6 md:p-8 rounded-3xl bg-blue-50/50 border border-blue-100 backdrop-blur-sm"
>
  <p className="text-slate-700 text-lg md:text-xl leading-relaxed text-center font-medium">
    <span className="text-blue-600 font-bold">CivicFix</span> is a real-time platform designed to simplify municipal grievance handling. 
    Whether it's a neighborhood issue or a city-wide concern, we provide a transparent tracking system 
    that connects citizens directly with moderators and resolution officers. 
    <span className="block mt-4 text-slate-500 text-base italic">
      File your request, receive a unique tracking ID, and watch your city improve in real-time.
    </span>
  </p>
</motion.div>
<br/>

      {/* SECTION 3: TRUST INDICATORS */}
      <section className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-10 pb-24 text-center">
        {[
          { icon: <ShieldCheck className="text-blue-600 mx-auto" />, title: "Secure & Verified", desc: "Mandatory verification for data authenticity." },
          { icon: <CheckCircle className="text-blue-600 mx-auto" />, title: "Stable Architecture", desc: "Optimized for high-concurrency requests." },
          { icon: <FilePlus className="text-blue-600 mx-auto" />, title: "Production Ready", desc: "Industrial security protocols applied." }
        ].map((item, index) => (
          <div key={index} className="space-y-4">
            {item.icon}
            <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed px-4">{item.desc}</p>
          </div>
        ))}
      </section>
    </motion.div>
  );
};

export default Home;