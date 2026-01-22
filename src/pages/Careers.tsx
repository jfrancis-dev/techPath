
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CAREERS } from '../data/careers';
import { motion } from 'framer-motion';

const Careers: React.FC = () => {
  const [sortOption, setSortOption] = useState<string>('difficulty-asc');

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-700 bg-red-100 border-red-200';
      case 'Medium': return 'text-yellow-700 bg-yellow-100 border-yellow-200';
      default: return 'text-green-700 bg-green-100 border-green-200';
    }
  };
  
  const getDemandColor = (level: string) => {
    switch (level) {
      case 'Very High': return 'text-purple-700 bg-purple-100 border-purple-200';
      case 'High': return 'text-blue-700 bg-blue-100 border-blue-200';
      case 'Medium': return 'text-teal-700 bg-teal-100 border-teal-200';
      default: return 'text-slate-600 bg-slate-100 border-slate-200';
    }
  };

  const getDifficultyWeight = (level: string) => {
    switch (level) {
      case 'High': return 3;
      case 'Medium': return 2;
      case 'Low': return 1;
      default: return 0;
    }
  };

  const getDemandWeight = (level: string) => {
    switch (level) {
      case 'Very High': return 4;
      case 'High': return 3;
      case 'Medium': return 2;
      case 'Low': return 1;
      default: return 0;
    }
  };

  const parseSalary = (str: string) => {
    return parseInt(str.split('-')[0].replace(/[^\d]/g, ''), 10);
  };

  const sortedCareers = [...CAREERS].sort((a, b) => {
    switch (sortOption) {
      case 'difficulty-asc':
        return getDifficultyWeight(a.difficulty) - getDifficultyWeight(b.difficulty);
      case 'difficulty-desc':
        return getDifficultyWeight(b.difficulty) - getDifficultyWeight(a.difficulty);
      case 'salary-asc':
        return parseSalary(a.salary.entry.metro) - parseSalary(b.salary.entry.metro);
      case 'salary-desc':
        return parseSalary(b.salary.entry.metro) - parseSalary(a.salary.entry.metro);
      case 'demand-asc':
        return getDemandWeight(a.demand) - getDemandWeight(b.demand);
      case 'demand-desc':
        return getDemandWeight(b.demand) - getDemandWeight(a.demand);
      default:
        return 0;
    }
  });

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen pb-16 bg-grid-pattern bg-tech-bg">
      
      {/* Dark Header */}
      <div className="bg-tech-primary pt-16 pb-24 px-4 sm:px-6 lg:px-8 border-b border-slate-800 mb-[-3rem] relative shadow-lg">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto text-center relative z-10">
           <div className="inline-block px-3 py-1 mb-6 text-xs font-mono font-bold tracking-wider text-tech-accent uppercase bg-slate-800 border border-slate-700 rounded-full">
               Career Library
            </div>
          <h1 className="text-4xl font-black text-white sm:text-6xl font-sans mb-6 tracking-tighter uppercase">
            Explore Careers
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto font-mono text-sm leading-relaxed">
            Detailed information on core IT roles in the Philippines, including responsibilities, skills, and starting salaries.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        
        {/* Sort Controls */}
        <div className="flex justify-center mb-12">
            <div className="relative w-full max-w-xs group shadow-lg">
               <select 
                 value={sortOption}
                 onChange={(e) => setSortOption(e.target.value)}
                 className="block w-full pl-4 pr-10 py-4 text-sm bg-white border-0 text-slate-900 font-mono font-bold shadow-sm appearance-none cursor-pointer hover:bg-slate-50 transition-colors uppercase rounded-lg focus:ring-2 focus:ring-tech-accent focus:outline-none"
               >
                 <option value="difficulty-asc">Sort: Difficulty (Easy First)</option>
                 <option value="difficulty-desc">Sort: Difficulty (Hard First)</option>
                 <option value="salary-asc">Sort: Salary (Low - High)</option>
                 <option value="salary-desc">Sort: Salary (High - Low)</option>
                 <option value="demand-asc">Sort: Demand (Low - High)</option>
                 <option value="demand-desc">Sort: Demand (High - Low)</option>
               </select>
               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
                  <i className="fa-solid fa-chevron-down text-xs"></i>
               </div>
            </div>
        </div>

        <motion.div 
            variants={container}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {sortedCareers.map((career) => (
            <motion.div key={career.id} variants={item} className="tech-card flex flex-col h-full group bg-white  ">
              
               {/* Image Section - Top of Card */}
               <div className="relative w-full h-56 overflow-hidden border-b border-slate-100">
                    <img src={career.image} alt={career.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity"></div>
                    
                    {/* Tags Overlaid on Image */}
                    <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
                        <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest border rounded backdrop-blur-md shadow-sm ${getDifficultyColor(career.difficulty)} bg-opacity-90`}>
                            Diff: {career.difficulty}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest border rounded backdrop-blur-md shadow-sm ${getDemandColor(career.demand)} bg-opacity-90`}>
                            Demand: {career.demand}
                        </span>
                    </div>
                </div>

              <div className="p-7 flex-1 flex flex-col">
                <div className="flex  items-start mb-5 border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-bold text-slate-900 font-mono group-hover:text-tech-accent transition-colors leading-tight uppercase tracking-tight">{career.title}</h3>
                </div>

                <p className="text-slate-600 mb-6 flex-1 text-sm leading-relaxed font-normal">{career.description}</p>
                
                {/* Salary Highlight */}
                <div className="mb-6 bg-slate-50 p-4 border border-slate-100 rounded-lg">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest mb-1 font-bold">Metro Manila</p>
                            <p className="text-sm font-bold text-slate-900 font-mono">{career.salary.entry.metro}</p>
                        </div>
                        <div className="border-l border-slate-200 pl-4">
                            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest mb-1 font-bold">Provincial</p>
                            <p className="text-sm font-bold text-slate-600 font-mono">{career.salary.entry.province}</p>
                        </div>
                    </div>
                </div>
                
                <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                        {career.skills.slice(0, 3).map(skill => (
                            <span key={skill} className="px-2 py-1 bg-white text-slate-600 border border-slate-300 text-[10px] font-mono font-bold uppercase rounded shadow-sm">
                                {skill}
                            </span>
                        ))}
                        {career.skills.length > 3 && (
                            <span className="px-2 py-1 bg-slate-100 text-slate-400 border border-slate-200 text-[10px] font-mono rounded">
                                +{career.skills.length - 3}
                            </span>
                        )}
                    </div>
                </div>

                <div className="mt-auto">
                    <Link 
                        to={`/careers/${career.id}`}
                        className="flex items-center justify-center w-full px-4 py-3 bg-slate-900 text-white border border-slate-900 hover:bg-[#f97316] hover:border-[#f97316] font-bold font-mono transition-all uppercase text-xs tracking-widest rounded-lg shadow-md"
                    >
                        View Guide <i className="fa-solid fa-chevron-right ml-2"></i>
                    </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Careers;
