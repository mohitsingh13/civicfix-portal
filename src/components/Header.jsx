import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Landmark, ChevronDown, UserCircle } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* 1. BRANDING SECTION */}
        <Link to="/" className="flex items-center gap-3 group ">
          <div className="bg-[#1e3a8a] p-2.5 rounded-xl group-hover:bg-blue-700 transition-colors shadow-lg shadow-blue-900/10">
            <Landmark className="text-white" size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-900 tracking-tighter leading-none">
              CivicFix
            </h1>
          </div>
        </Link>

        {/* 2. NAVIGATION & ROLE SWITCHER */}
        <div className="flex items-center gap-8 ">
          <Link
  to="/project-info"
  className="px-3 py-2 md:px-4 md:py-2 ml-2 bg-blue-600 text-white rounded-full flex items-center gap-2 shadow-md"
>
  <span className="text-[11px] sm:text-sm font-semibold">
    {/* Show 'Info' on mobile, full text on desktop */}
    <span className="sm:hidden">Info</span>
    <span className="hidden sm:inline">Project Info & Demo</span>
  </span>
</Link>

          {/* THE ROLE SWITCHER (Click-based for Mobile & Desktop) */}
          <div className="relative">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`flex items-center gap-2.5 border px-4 py-2 rounded-xl transition-all ${
                isMenuOpen
                  ? "border-blue-300 bg-blue-50"
                  : "bg-slate-50 border-slate-200"
              }`}
            >
              <UserCircle
                size={20}
                className={isMenuOpen ? "text-blue-500" : "text-slate-500"}
              />
              <span className="text-sm font-bold text-slate-700">
                Login User
              </span>
              <ChevronDown
                size={14}
                className={`text-slate-400 transition-transform duration-200 ${
                  isMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {/* Dropdown Menu - Controlled by React State + Framer Motion */}
            <AnimatePresence>
              {isMenuOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-3 w-56 bg-white border border-slate-200 rounded-2xl shadow-2xl z-50 overflow-hidden"
                >
                  <div className="p-2 space-y-1">
                    <p className="px-3 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                      Select Access Level
                    </p>

                    <Link
                      to="/login"
                      onClick={() => setIsMenuOpen(false)} // Closes menu when link is clicked
                      className="flex items-center justify-between px-3 py-2.5 hover:bg-blue-50 rounded-xl group/item"
                    >
                      <span className="text-sm font-medium text-slate-700">
                        Mentor / Moderator / Officer
                      </span>
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500 opacity-0 group-hover/item:opacity-100 transition-opacity"></div>
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;