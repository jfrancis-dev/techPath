import { useState } from 'react';

import { motion } from 'framer-motion';
import { CAREERS } from '../data/careers';
import CareerCard from '../components/CareerCard';

/* ----------------------------------
   Utility Mappings
----------------------------------- */
const DIFFICULTY_WEIGHT: Record<string, number> = {
  Low: 1,
  Medium: 2,
  High: 3,
};

const DEMAND_WEIGHT: Record<string, number> = {
  Low: 1,
  Medium: 2,
  High: 3,
  'Very High': 4,
};

const DIFFICULTY_COLOR: Record<string, string> = {
  High: 'text-red-700 bg-red-100 border-red-200',
  Medium: 'text-yellow-700 bg-yellow-100 border-yellow-200',
  Low: 'text-green-700 bg-green-100 border-green-200',
};

const DEMAND_COLOR: Record<string, string> = {
  'Very High': 'text-purple-700 bg-purple-100 border-purple-200',
  High: 'text-blue-700 bg-blue-100 border-blue-200',
  Medium: 'text-teal-700 bg-teal-100 border-teal-200',
  Low: 'text-slate-600 bg-slate-100 border-slate-200',
};

/* ----------------------------------
   Animation Variants
----------------------------------- */
const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};



/* ----------------------------------
   Helpers
----------------------------------- */
const parseSalary = (value: string) =>
  Number(value.split('-')[0].replace(/[^\d]/g, ''));

function Careers() {
  const [sortOption, setSortOption] = useState('difficulty-asc');

  const sortedCareers = [...CAREERS].sort((a, b) => {
    switch (sortOption) {
      case 'difficulty-asc':
        return DIFFICULTY_WEIGHT[a.difficulty] - DIFFICULTY_WEIGHT[b.difficulty];
      case 'difficulty-desc':
        return DIFFICULTY_WEIGHT[b.difficulty] - DIFFICULTY_WEIGHT[a.difficulty];
      case 'salary-asc':
        return parseSalary(a.salary.entry.metro) - parseSalary(b.salary.entry.metro);
      case 'salary-desc':
        return parseSalary(b.salary.entry.metro) - parseSalary(a.salary.entry.metro);
      case 'demand-asc':
        return DEMAND_WEIGHT[a.demand] - DEMAND_WEIGHT[b.demand];
      case 'demand-desc':
        return DEMAND_WEIGHT[b.demand] - DEMAND_WEIGHT[a.demand];
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen pb-16 bg-tech-bg bg-grid-pattern">
      {/* ================= HEADER ================= */}
      <header className="relative bg-tech-primary py-16 px-4 border-b border-slate-800 shadow-lg mb-[-3rem]">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto text-center">
            <motion.div 
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6 }}
                                >
          <span className="inline-block px-3 py-1 mb-6 text-xs font-mono font-bold uppercase tracking-wider text-tech-accent bg-slate-800 border border-slate-700 rounded-full">
            Career Library
          </span>

          <h1 className="text-4xl sm:text-6xl font-black text-white uppercase tracking-tighter mb-6">
            Explore Careers
          </h1>

          <p className="max-w-2xl mx-auto text-sm font-mono text-slate-400 leading-relaxed">
            Detailed information on core IT roles in the Philippines, including
            responsibilities, skills, and starting salaries.
          </p>
          </motion.div>
        </div>
      </header>

      <main className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4">
       <div className="flex justify-center mb-12">
           <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
               
                >
  <div className="relative w-full max-w-xs shadow-lg">
    <select
      value={sortOption}
      onChange={(e) => setSortOption(e.target.value)}
      className="w-full py-4 pl-4 pr-10 text-sm font-mono font-bold uppercase bg-white text-slate-900 rounded-lg cursor-pointer focus:ring-2 focus:ring-tech-accent appearance-none"
    >
      <option value="difficulty-asc">Difficulty (Easy First)</option>
      <option value="difficulty-desc">Difficulty (Hard First)</option>
      <option value="salary-asc">Salary (Low → High)</option>
      <option value="salary-desc">Salary (High → Low)</option>
      <option value="demand-asc">Demand (Low → High)</option>
      <option value="demand-desc">Demand (High → Low)</option>
    </select>

    {/* Font Awesome chevron */}
    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none text-slate-500">
      <i className="fa-solid fa-chevron-down text-xs" />
    </div>
  </div>
  </motion.div>
</div>


        {/* ================= CARDS ================= */}
        <motion.div
  variants={containerVariants}
  initial="hidden"
  animate="show"
  className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
>
  {sortedCareers.map((career) => (
    <CareerCard
      key={career.id}
      career={career}
      difficultyColor={DIFFICULTY_COLOR}
      demandColor={DEMAND_COLOR}
    />
  ))}
</motion.div>

      </main>
    </div>
  );
}

export default Careers;
