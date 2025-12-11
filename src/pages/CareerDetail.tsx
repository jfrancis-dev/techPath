
import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { CAREERS } from '../data/careers';

const CareerDetail: React.FC = () => {
  const { careerId } = useParams<{ careerId: string }>();
  const career = CAREERS.find(c => c.id === careerId);

  if (!career) {
    return <Navigate to="/careers" replace />;
  }

  const relatedCareer = CAREERS.find(c => c.id === career.relatedPathId);

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-tech-bg bg-grid-pattern">
      <div className="max-w-5xl mx-auto">
        <Link to="/careers" className="inline-flex items-center text-slate-500 hover:text-slate-900 mb-10 font-mono text-xs uppercase tracking-widest transition-colors group">
            <i className="fa-solid fa-chevron-left mr-2 group-hover:-translate-x-1 transition-transform"></i>
            Return to Database
        </Link>
        
        <div className="mb-12 pb-8 border-b border-slate-200">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6">
                <div>
                   <div className="text-xs font-mono text-tech-accent uppercase tracking-widest mb-2 font-bold">Protocol ID: {career.id}</div>
                   <h1 className="text-4xl sm:text-5xl font-black text-slate-900 font-sans tracking-tighter uppercase mb-4 sm:mb-0">{career.title}</h1>
                </div>
            </div>
            <p className="text-xl text-slate-600 leading-relaxed max-w-3xl font-mono text-sm">{career.description}</p>
        </div>

        {/* Salary Dashboard - Technical Table Look */}
        <div className="tech-card p-8 mb-16 bg-white">
            <div className="flex items-center mb-8 border-b border-slate-100 pb-4">
                 <h2 className="text-xl font-bold text-slate-900 font-mono uppercase tracking-tight">Compensation_Structure</h2>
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
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
            {/* Responsibilities */}
            <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-8 font-sans uppercase tracking-tight">Execution Tasks</h2>
                <div className="space-y-0 border-l border-slate-200 ml-3">
                    {career.responsibilities.map((item, idx) => (
                        <div key={idx} className="flex items-start pl-6 pb-8 relative">
                            <div className="absolute -left-[5px] top-1 w-2.5 h-2.5 bg-slate-900 rounded-none transform rotate-45"></div>
                            <span className="text-slate-600 text-sm leading-relaxed font-mono">{item}</span>
                        </div>
                    ))}
                </div>
            </div>

             {/* Skills */}
             <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-8 font-sans uppercase tracking-tight">Dependencies</h2>
                <div className="flex flex-wrap gap-2">
                    {career.skills.map((skill) => (
                        <span key={skill} className="px-3 py-2 bg-white text-slate-700 border border-slate-300 text-xs font-mono font-bold uppercase tracking-wider hover:border-slate-900 transition-colors cursor-default">
                            {skill}
                        </span>
                    ))}
                </div>
                
                <div className="mt-12">
                    <h2 className="text-xl font-bold text-slate-900 mb-6 font-mono uppercase tracking-tight">Hiring_Entities</h2>
                    <div className="grid grid-cols-2 gap-2">
                        {career.topCompanies.map((company) => (
                            <div key={company} className="bg-slate-50 px-4 py-3 border border-slate-200 text-center flex items-center justify-center hover:bg-slate-100 transition-colors">
                                <span className="text-slate-700 font-bold font-mono text-[10px] uppercase tracking-wide">{company}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>

        {/* Upgrade Paths */}
        <div className="mb-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-8 font-sans uppercase tracking-tight">Career Roadmap</h2>
            <div className="tech-card p-8 bg-white">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative">
                    {/* Vertical Line for desktop */}
                    <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-px bg-slate-200 -ml-px"></div>
                    
                    <div>
                        <div className="flex items-center mb-6">
                            <div className="w-6 h-6 bg-green-500 flex items-center justify-center text-white font-bold text-xs mr-3">V</div>
                            <h3 className="font-bold text-slate-900 font-mono text-sm uppercase tracking-wider">Vertical Scaling</h3>
                        </div>
                        <ul className="space-y-3 pl-9">
                            {career.futurePaths.map((path) => (
                                <li key={path} className="text-slate-600 text-sm font-mono list-disc">
                                    {path}
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div>
                        <div className="flex items-center mb-6">
                             <div className="w-6 h-6 bg-purple-600 flex items-center justify-center text-white font-bold text-xs mr-3">L</div>
                             <h3 className="font-bold text-slate-900 font-mono text-sm uppercase tracking-wider">Lateral Movement</h3>
                        </div>
                         <ul className="space-y-3 pl-9">
                            {career.adjacentPaths.map((path) => (
                                <li key={path} className="text-slate-600 text-sm font-mono list-disc">
                                    {path}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>

        {/* Related Path */}
        {relatedCareer && (
             <div className="border-t border-slate-200 pt-12">
                <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6 font-mono">Alternative Protocol Found</h2>
                <Link to={`/careers/${relatedCareer.id}`} className="block group">
                    <div className="tech-card p-8 group-hover:bg-slate-50 transition-colors">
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
             </div>
        )}

      </div>
    </div>
  );
};

export default CareerDetail;
