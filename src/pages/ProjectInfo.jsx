import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Layout, Database, Code2, Users, CheckCircle2 } from 'lucide-react';

const ProjectInfo = () => {
  const slideUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <motion.div 
      initial="hidden" 
      animate="visible" 
      className="min-h-screen bg-[#fcfcfd] text-slate-900 font-sans pb-20"
    >
      

      <div className="max-w-4xl mx-auto px-6 pt-16">
        
        {/* Section 1: The Story (The "Why") */}
        <motion.section variants={slideUp} className="mb-20">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6 text-slate-900">
            Why I built CivicFix
          </h1>
          <div className="prose prose-slate prose-lg text-slate-600 space-y-4">
            <p>
              I noticed a common problem: municipal grievance systems often feel like "black holes." Citizens file a complaint and then wait weeks without any real update, while officials struggle with messy paperwork and manual tracking.
            </p>
            <p>
              I wanted to bridge that gap. **CivicFix** was born out of the idea that government services should feel as fast and intuitive as a modern delivery app. My goal was to create a transparent, real-time bridge between the people and the authorities.
            </p>
          </div>
        </motion.section>

        {/* Section 2: Technical Approach (The "How") */}
        <motion.section variants={slideUp} className="mb-20">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Code2 className="text-blue-600" /> How I approached the build
          </h2>
          
          <div className="space-y-12">
            {/* Frontend Focus */}
            <div className="relative pl-8 border-l-2 border-blue-100">
              <div className="absolute -left-2.25 top-0 w-4 h-4 rounded-full bg-blue-600 shadow-lg shadow-blue-200" />
              <h3 className="text-xl font-bold mb-3 text-slate-900">Frontend: The Core Experience</h3>
              <p className="text-slate-600 leading-relaxed mb-4">
                Since I specialize in the frontend, I spent a lot of time on **User Flow**. I used **React** to keep the interface modular and **Tailwind CSS** for a clean, professional aesthetic. To make the app feel alive, I integrated **Framer Motion** for smooth transitions between dashboard views and tracking states.
              </p>
              <div className="flex flex-wrap gap-2">
                {['React.js', 'Tailwind', 'Framer Motion', 'Lucide Icons'].map(tech => (
                  <span key={tech} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-md text-xs font-bold border border-blue-100 uppercase tracking-wider">{tech}</span>
                ))}
              </div>
            </div>

            {/* Backend Ownership */}
            <div className="relative pl-8 border-l-2 border-emerald-100">
              <div className="absolute -left-2.25 top-0 w-4 h-4 rounded-full bg-emerald-500 shadow-lg shadow-emerald-100" />
              <h3 className="text-xl font-bold mb-3 text-slate-900">Backend: Powering the Logic</h3>
              <p className="text-slate-600 leading-relaxed">
                While my passion is UI/UX, I knew a project like this needed a solid backbone. I personally architected the **Supabase** backend to handle real-time status updates. I implemented **Role-Based Access Control (RBAC)** to ensure a Citizen cannot see an Officer's dashboard, and wrote the logic for generating custom tracking IDs.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Section 3: User Tiers */}
        <motion.section variants={slideUp} className="mb-20">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
            <Users className="text-blue-600" /> Multi-User Workflow
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { title: "Citizen", task: "Reports issue & tracks live progress via unique ID." },
              { title: "Moderator", task: "Verifies authentic complaints and assigns departments." },
              { title: "Officer", task: "Investigates field work and provides final resolution." }
            ].map((tier, i) => (
              <div key={i} className="p-6 rounded-2xl bg-white border border-slate-100 shadow-sm">
                <CheckCircle2 className="text-blue-600 mb-3" size={20} />
                <h4 className="font-bold mb-1">{tier.title}</h4>
                <p className="text-sm text-slate-500">{tier.task}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Section 4: Access for Recruiters */}
        <motion.section variants={slideUp} className="bg-slate-900 text-white p-8 md:p-12 rounded-4xl shadow-2xl">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h2 className="text-2xl font-bold">Try the Dashboards</h2>
              <p className="text-slate-400 mt-1">I've created these accounts for your review:</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">mentor Access</span>
              <p className="mt-2 font-mono text-sm opacity-90 underline">mentor123</p>
              <p className="font-mono text-sm opacity-90">Pass: mentor@123</p>
            </div>
            <div className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700">
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400">Moderator Access</span>
              <p className="mt-2 font-mono text-sm opacity-90 underline">mod123</p>
              <p className="font-mono text-sm opacity-90">Pass: mod@123</p>
            </div>
            <div className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700">
              <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">Officer Access</span>
              <p className="mt-2 font-mono text-sm opacity-90 underline">officer123</p>
              <p className="font-mono text-sm opacity-90">Pass: officer@123</p>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-slate-800 text-center">
            <p className="text-slate-400 text-sm mb-6">
              "Building this was about more than just code—it was about creating a system that actually makes sense for the people using it."
            </p>
            <Link to="/" className="text-blue-400 font-bold hover:text-blue-300 transition-colors">
              Return to Home Dashboard →
            </Link>
          </div>
        </motion.section>
      </div>
    </motion.div>
  );
};

export default ProjectInfo;