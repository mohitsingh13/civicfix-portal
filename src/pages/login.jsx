import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Lock, User, ShieldCheck, AlertCircle } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  
  // 1. Setup State for inputs and errors
  const [loginData, setLoginData] = useState({ userId: '', password: '' });
  const [error, setError] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    setError(""); // Clear previous errors

    // 2. Define our Demo Credentials
    const credentials = {
      mentor: { id: "mentor123", pass: "mentor@123", path: "/mentor" },
      moderator: { id: "mod123", pass: "mod@123", path: "/moderator" },
      officer: { id: "officer123", pass: "officer@123", path: "/officer" }
    };

    const { userId, password } = loginData;

    // 3. Validation Logic
    if (userId === credentials.mentor.id && password === credentials.mentor.pass) {
      localStorage.setItem('isAuth', 'true');
      localStorage.setItem('userRole', 'mentor');
      navigate(credentials.mentor.path);
    } 
    else if (userId === credentials.moderator.id && password === credentials.moderator.pass) {
      localStorage.setItem('isAuth', 'true');
      localStorage.setItem('userRole', 'moderator');
      navigate(credentials.moderator.path);
    } 
    else if (userId === credentials.officer.id && password === credentials.officer.pass) {
      localStorage.setItem('isAuth', 'true');
      localStorage.setItem('userRole', 'officer');
      navigate(credentials.officer.path);
    } 
    else {
      setError("Invalid Employee ID or Password. Please try again.");
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 flex items-center justify-center px-6">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full bg-white rounded-[2.5rem] shadow-2xl shadow-blue-900/5 border border-slate-200 overflow-hidden"
      >
        <div className="bg-blue-900 p-10 text-white text-center">
          <div className="bg-white/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-white/20">
            <Lock size={30} />
          </div>
          <h2 className="text-2xl font-bold">Staff Login</h2>
          <p className="text-blue-200 text-sm mt-2 font-medium"> civicfix-portal</p>
        </div>

        {/* Error Message Display */}
        {error && (
          <div className="mx-10 mt-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-2xl flex items-center gap-3 font-bold text-xs animate-shake">
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="p-10 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Employee ID</label>
            <div className="relative">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="Enter your ID"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                required
                value={loginData.userId}
                onChange={(e) => setLoginData({...loginData, userId: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="password" 
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-4 py-4 outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                required
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
              />
            </div>
          </div>

          <button 
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-blue-600/20 active:scale-[0.98]"
          >
            Sign In to Dashboard
          </button>

          <div className="flex items-center justify-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest pt-4">
            <ShieldCheck size={14} /> Encrypted Session
          </div>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;