import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Landmark, ChevronDown, UserCircle } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white border-b border-slate-200  top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* 1. BRANDING SECTION */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="bg-[#1e3a8a] p-2.5 rounded-xl group-hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/10">
            <Landmark className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter leading-none">CivicFix</h1>
            
          </div>
        </Link>

        {/* 2. NAVIGATION & ROLE SWITCHER */}
        <div className="flex items-center gap-8">
         
          <Link 
  to="/project-info" 
  className="hidden md:block px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-all shadow-md hover:shadow-lg"
>
  Project Info & Demo
</Link>

          {/* THE ROLE SWITCHER (Demo Mode) */}
          <div className="relative group">
            <button className="flex items-center gap-2.5 bg-slate-50 border border-slate-200 px-4 py-2 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all">
              <UserCircle size={20} className="text-slate-500" />
              <span className="text-sm font-bold text-slate-700">Login User</span>
              <ChevronDown size={14} className="text-slate-400 group-hover:rotate-180 transition-transform" />
            </button>

            {/* Dropdown Menu */}
            <motion.div 
              className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-2xl shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 overflow-hidden"
            >
              <div className="p-2 space-y-1">
                <p className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Access Level</p>
                
                <Link to="/login" className="flex items-center justify-between px-3 py-2.5 hover:bg-blue-50 rounded-xl group/item">
                  <span className="text-sm font-medium text-slate-700">Mentor / Moderator / officer</span>
                  <div className="w-1.5 h-1.5 rounded-full bg-green-500 opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                </Link>
                
                
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;