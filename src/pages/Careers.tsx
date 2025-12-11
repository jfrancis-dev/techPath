
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CAREERS } from '../data/careers';

const Careers: React.FC = () => {
  const [sortOption, setSortOption] = useState<string>('difficulty-asc');

  const getDifficultyColor = (level: string) => {
    switch (level) {
      case 'High': return 'text-red-600 border-red-200 bg-red-50';
      case 'Medium': return 'text-yellow-600 border-yellow-200 bg-yellow-50';
      default: return 'text-green-600 border-green-200 bg-green-50';
    }
  };
  
  const getDemandColor = (level: string) => {
    switch (level) {
      case 'Very High': return 'text-purple-600 border-purple-200 bg-purple-50';
      case 'High': return 'text-blue-600 border-blue-200 bg-blue-50';
      case 'Medium': return 'text-teal-600 border-teal-200 bg-teal-50';
      default: return 'text-slate-500 border-slate-200 bg-slate-50';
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

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-tech-bg">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
           <div className="inline-block px-3 py-1 mb-4 text-xs font-mono font-bold tracking-wider text-slate-500 uppercase bg-slate-100 border border-slate-200">
              Database_Access: Full
            </div>
          <h1 className="text-4xl font-black text-slate-900 sm:text-6xl font-sans mb-4 tracking-tighter uppercase">
            Career Protocols
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10 font-mono text-sm">
            Core entry-level role documentation for the Philippine tech ecosystem.
          </p>

          {/* Sort Controls */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-xs group">
               <select 
                 value={sortOption}
                 onChange={(e) => setSortOption(e.target.value)}
                 className="block w-full pl-4 pr-10 py-3 text-sm bg-white border border-slate-900 rounded-none focus:outline-none focus:ring-0 text-slate-900 font-mono font-bold shadow-sm appearance-none cursor-pointer hover:bg-slate-50 transition-colors uppercase"
               >
                 <option value="difficulty-asc">Sort: Difficulty (Easy First)</option>
                 <option value="difficulty-desc">Sort: Difficulty (Hard First)</option>
                 <option value="salary-asc">Sort: Salary (Low - High)</option>
                 <option value="salary-desc">Sort: Salary (High - Low)</option>
                 <option value="demand-asc">Sort: Demand (Low - High)</option>
                 <option value="demand-desc">Sort: Demand (High - Low)</option>
               </select>
               <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-900 bg-slate-100 h-full border-l border-slate-900 px-3">
                  <i className="fa-solid fa-chevron-down text-xs"></i>
               </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedCareers.map((career, index) => (
            <div key={career.id} className="tech-card flex flex-col h-full group animate-fade-in-up bg-white" style={{ animationDelay: `${index * 0.05}s` }}>
              <div className="p-7 flex-1 flex flex-col">
                <div className="flex justify-between items-start mb-5 border-b border-slate-100 pb-4">
                    <h3 className="text-xl font-bold text-slate-900 font-mono group-hover:text-tech-accent transition-colors leading-tight uppercase tracking-tight">{career.title}</h3>
                </div>
                
                <div className="flex items-center gap-2 mb-6 flex-wrap">
                    <span className={`inline-flex items-center px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-widest border ${getDifficultyColor(career.difficulty)}`}>
                        Diff: {career.difficulty}
                    </span>
                    <span className={`inline-flex items-center px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-widest border ${getDemandColor(career.demand)}`}>
                        Dem: {career.demand}
                    </span>
                </div>

                <p className="text-slate-600 mb-6 flex-1 text-sm leading-relaxed font-normal">{career.description}</p>
                
                {/* Salary Highlight */}
                <div className="mb-6 bg-slate-50 p-3 border border-slate-100">
                    <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest mb-1 font-bold">Entry Salary (Metro)</p>
                    <p className="text-lg font-bold text-slate-900 font-mono">{career.salary.entry.metro}</p>
                </div>
                
                <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                        {career.skills.slice(0, 3).map(skill => (
                            <span key={skill} className="px-2 py-1 bg-white text-slate-600 border border-slate-300 text-[10px] font-mono font-bold uppercase">
                                {skill}
                            </span>
                        ))}
                        {career.skills.length > 3 && (
                            <span className="px-2 py-1 bg-slate-100 text-slate-400 border border-slate-200 text-[10px] font-mono">
                                +{career.skills.length - 3}
                            </span>
                        )}
                    </div>
                </div>

                <div className="mt-auto">
                    <Link 
                        to={`/careers/${career.id}`}
                        className="flex items-center justify-center w-full px-4 py-3 bg-slate-900 text-white border border-slate-900 hover:bg-white hover:text-slate-900 font-bold font-mono transition-all uppercase text-xs tracking-widest"
                    >
                        Access_Data <i className="fa-solid fa-chevron-right ml-2"></i>
                    </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Careers;
