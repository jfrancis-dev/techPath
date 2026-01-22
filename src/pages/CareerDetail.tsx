
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CAREERS } from '../data/careers';
import { motion } from 'framer-motion';

const CareerDetail: React.FC = () => {
  const { careerId } = useParams<{ careerId: string }>();
  const career = CAREERS.find(c => c.id === careerId);

  if (!career) {
    return <Navigate to="/careers" replace />;
  }

  const relatedCareer = CAREERS.find(c => c.id === career.relatedPathId);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      initial="hidden"
      animate="show"
      variants={container}
      className="min-h-screen pb-8 px-4 sm:px-6 lg:px-8 bg-tech-bg bg-grid-pattern"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div variants={item} className="mb-6">
            <Link to="/careers" className="inline-flex items-center text-slate-500 hover:text-slate-900 font-mono text-xs uppercase tracking-widest transition-colors group">
                <i className="fa-solid fa-chevron-left mr-2 group-hover:-translate-x-1 transition-transform"></i>
                Back to all careers
            </Link>
        </motion.div>
        
        {/* HERO SECTION - Dark Mode */}
        <motion.div variants={item} className="mb-12 bg-tech-primary p-8 md:p-12 text-white shadow-xl relative overflow-hidden border border-slate-800">
            {/* Decorative background element */}
            <div className="absolute top-0 right-0 p-4 opacity-10">
                <i className="fa-solid fa-terminal text-9xl"></i>
            </div>
            
            <div className="relative z-10">
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-8">
                    <div>
                       <div className="text-xs font-mono text-tech-accent uppercase tracking-widest mb-3 font-bold flex items-center">
                           <span className="w-2 h-2 inline-block bg-tech-accent mr-2 rounded-full animate-pulse"></span>
                           ID: {career.id}
                       </div>
                       <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-white font-sans tracking-tighter uppercase mb-6 sm:mb-0 leading-tight">
                           {career.title}
                       </h1>
                    </div>
                </div>
                <p className="text-lg md:text-xl text-slate-300 leading-relaxed max-w-3xl font-mono text-sm border-l-2 border-slate-700 pl-6">
                    {career.description}
                </p>
            </div>
        </motion.div>

        {/* Salary Dashboard - Keep Light for Contrast/Readability of Data */}
        <motion.div variants={item} className="tech-card p-8 mb-16 bg-white shadow-lg">
            <div className="flex items-center mb-8 border-b border-slate-100 pb-4">
                 <h2 className="text-xl font-bold text-slate-900 font-mono uppercase tracking-tight">Salary Guide</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-slate-200 divide-y md:divide-y-0 md:divide-x divide-slate-200">
                <div className="p-6 flex flex-col justify-between hover:bg-slate-50 transition-colors">
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">Entry Level (0-2 Yrs)</h3>
                    <div className="space-y-4">
                        <div>
                             <span className="text-xs text-slate-500 block mb-1 font-mono font-bold">Metro Manila</span>
                             <span className="text-lg font-bold text-slate-900 font-mono">{career.salary.entry.metro}</span>
                        </div>
                        <div>
                             <span className="text-xs text-slate-500 block mb-1 font-mono font-bold">Provincial</span>
                             <span className="text-lg font-bold text-slate-600 font-mono">{career.salary.entry.province}</span>
                        </div>
                    </div>
                </div>
                <div className="p-6 flex flex-col justify-center hover:bg-slate-50 transition-colors">
                     <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">Mid Level (3-5 Yrs)</h3>
                     <p className="text-2xl font-bold text-tech-blue font-mono">{career.salary.midLevel}</p>
                     <p className="text-[10px] text-slate-400 mt-2 font-mono uppercase">Est. Monthly Gross</p>
                </div>
                <div className="p-6 flex flex-col justify-center hover:bg-slate-50 transition-colors">
                     <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">Senior Level (5+ Yrs)</h3>
                     <p className="text-2xl font-bold text-tech-accent font-mono">{career.salary.seniorLevel}</p>
                     <p className="text-[10px] text-slate-400 mt-2 font-mono uppercase">Est. Monthly Gross</p>
                </div>
            </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Responsibilities */}
            <motion.div variants={item}>
                <h2 className="text-2xl font-bold text-slate-900 mb-8 font-sans uppercase tracking-tight">Key Responsibilities</h2>
                <div className="space-y-0 border-l border-slate-200 ml-3">
                    {career.responsibilities.map((item, idx) => (
                        <div key={idx} className="flex items-start pl-6 pb-8 relative">
                            <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-slate-900 rounded-none transform rotate-45"></div>
                            <span className="text-slate-600 text-sm leading-relaxed font-mono">{item}</span>
                        </div>
                    ))}
                </div>
            </motion.div>

             {/* Skills */}
             <motion.div variants={item}>
                <h2 className="text-2xl font-bold text-slate-900 mb-8 font-sans uppercase tracking-tight">Required Skills</h2>
                <div className="flex flex-wrap gap-2 mb-12">
                    {career.skills.map((skill) => (
                        <span key={skill} className="px-3 py-2 bg-white text-slate-700 border border-slate-300 text-xs font-mono font-bold uppercase tracking-wider hover:border-slate-900 hover:text-slate-900 transition-colors cursor-default shadow-sm">
                            {skill}
                        </span>
                    ))}
                </div>
                
                {/* Top Employers - Dark Segment */}
                <div className="bg-tech-primary p-8 text-white border border-slate-800 shadow-lg relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-white opacity-5 rounded-bl-full"></div>
                    <h2 className="text-sm font-bold text-white mb-6 font-mono uppercase tracking-widest flex items-center">
                        <i className="fa-solid fa-building mr-3 text-tech-accent"></i> Top Employers
                    </h2>
                    <div className="grid grid-cols-1 gap-3">
                        {career.topCompanies.map((company) => (
                            <div key={company} className="bg-slate-800/50 px-4 py-3 border border-slate-700 text-center flex items-center justify-center hover:bg-slate-800 transition-colors group cursor-default">
                                <span className="text-slate-300 font-bold font-mono text-[10px] uppercase tracking-wide group-hover:text-white transition-colors">{company}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>
        </div>

        {/* Upgrade Paths - Dark Mode */}
        <motion.div variants={item} className="mb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 font-sans uppercase tracking-tight">Career Progression</h2>
            <div className="tech-card p-8 bg-tech-primary text-white border-slate-800 shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
                    {/* Vertical Line for desktop */}
                    <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-slate-700 -ml-px"></div>
                    
                    <div>
                        <div className="flex items-center mb-6">
                            <div className="w-8 h-8 bg-green-500 flex items-center justify-center text-white font-bold text-sm mr-4 shadow-lg shadow-green-900/50">V</div>
                            <h3 className="font-bold text-white font-mono text-sm uppercase tracking-wider">Moving Up (Vertical)</h3>
                        </div>
                        <ul className="space-y-4 pl-12">
                            {career.futurePaths.map((path) => (
                                <li key={path} className="text-slate-400 text-sm font-mono list-disc marker:text-green-500">
                                    {path}
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div>
                        <div className="flex items-center mb-6">
                             <div className="w-8 h-8 bg-purple-600 flex items-center justify-center text-white font-bold text-sm mr-4 shadow-lg shadow-purple-900/50">L</div>
                             <h3 className="font-bold text-white font-mono text-sm uppercase tracking-wider">Switching Roles (Lateral)</h3>
                        </div>
                         <ul className="space-y-4 pl-12">
                            {career.adjacentPaths.map((path) => (
                                <li key={path} className="text-slate-400 text-sm font-mono list-disc marker:text-purple-500">
                                    {path}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </motion.div>

        {/* Related Path */}
        {relatedCareer && (
             <motion.div variants={item} className="border-t border-slate-200 pt-12">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 font-mono">Related Career</h2>
                <Link to={`/careers/${relatedCareer.id}`} className="block group">
                    <div className="tech-card p-8 group-hover:bg-slate-50 transition-colors bg-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 font-mono uppercase">{relatedCareer.title}</h3>
                                <p className="text-slate-500 text-sm mt-2 font-mono">{relatedCareer.description}</p>
                            </div>
                            <span className="text-slate-900 font-bold text-xl group-hover:translate-x-2 transition-transform">
                                <i className="fa-solid fa-arrow-right"></i>
                            </span>
                        </div>
                    </div>
                </Link>
             </motion.div>
        )}

      </div>
    </motion.div>
  );
};

export default CareerDetail;
