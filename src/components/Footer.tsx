
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-tech-primary border-t border-slate-200 mt-auto">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
             <span className="text-xl font-mono font-bold text-tech-accent">TechPath<span className="text-tech-blue">_</span></span>
             <p className="text-white text-sm mt-2">Guiding Filipino IT Students since 2026.</p>
          </div>
      
        </div>
        <div className="mt-8 border-t border-slate-100 pt-8 text-center text-xs text-white font-mono">
          &copy; 2025 TechPath Philippines. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
