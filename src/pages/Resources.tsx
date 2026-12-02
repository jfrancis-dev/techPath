import React, { useState, useMemo } from 'react';
import { CAREERS } from '../data/careers';
import { RESOURCES } from '../data/resources';
import type { ResourceType } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import ResourceCard from '../components/ResourceCard';

const ITEMS_PER_PAGE = 6;

const Resources: React.FC = () => {
  const [selectedCareerId, setSelectedCareerId] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);

  /* ---------------------------------------------
   * Derived Data
   * ------------------------------------------- */

  const careerOptions = useMemo(
    () => [
      { id: 'all', title: 'All Resources' },
      ...CAREERS.map(c => ({ id: c.id, title: c.title })),
    ],
    []
  );

  function selectCareer(careerId: string) {
    setSelectedCareerId(careerId);
    setCurrentPage(1);
  }

  function search(term: string) {
    setSearchTerm(term);
    setCurrentPage(1);
  }

  const filteredResources = useMemo(() => {
    const term = searchTerm.toLowerCase();

    return RESOURCES.filter(r => {
      const matchesCareer =
        selectedCareerId === 'all' || r.careerId === selectedCareerId;

      const matchesSearch =
        r.title.toLowerCase().includes(term) ||
        r.description.toLowerCase().includes(term) ||
        r.platform.toLowerCase().includes(term);

      return matchesCareer && matchesSearch;
    });
  }, [selectedCareerId, searchTerm]);

  const totalPages = Math.ceil(filteredResources.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;

  const currentResources = filteredResources.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  /* ---------------------------------------------
   * Handlers
   * ------------------------------------------- */

  const handlePageChange = (page: number) => {
    if (page < 1 || page > totalPages) return;

    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const getIconForType = (type: ResourceType) => {
    switch (type) {
      case 'Video':
        return <i className="fa-solid fa-play text-sm" />;
      case 'Course':
        return <i className="fa-solid fa-graduation-cap text-sm" />;
      case 'Documentation':
        return <i className="fa-solid fa-file-code text-sm" />;
      case 'Practice':
        return <i className="fa-solid fa-terminal text-sm" />;
      default:
        return null;
    }
  };

  /* ---------------------------------------------
   * Render
   * ------------------------------------------- */

  return (
    <div className="min-h-screen pb-16 bg-tech-bg bg-grid-pattern">

      {/* Header */}
      <div className="bg-tech-primary py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 mb-12 shadow-md relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-5 pointer-events-none" />
        <div className="max-w-7xl mx-auto text-center relative z-10">
                <motion.div 
                          initial={{ opacity: 0, y: -20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.6 }}
                      >
          <div className="inline-block px-3 py-1 mb-6 text-xs font-mono font-bold tracking-wider text-tech-accent uppercase bg-slate-800 border border-slate-700 rounded-full">
            Learning Hub
          </div>
          <h1 className="text-4xl font-black text-white sm:text-5xl md:text-6xl font-sans tracking-tighter uppercase mb-6">
            Free Resources
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto font-mono text-sm leading-relaxed">
            Curated, high-quality free resources to level up your skills.
          </p>
            </motion.div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Search */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="max-w-2xl mx-auto mb-12 relative z-10 -mt-20"
        >
          <div className="relative group shadow-xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <i className="fa-solid fa-magnifying-glass text-slate-400 group-focus-within:text-tech-primary transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-11 pr-4 py-4 border-0 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-tech-accent text-sm font-mono transition-all rounded-lg"
              placeholder="Search topics (e.g. 'React', 'Security')..."
              value={searchTerm}
              onChange={e => search(e.target.value)}
            />
          </div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-10">

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:w-1/4"
          >
            <div className="bg-white border border-slate-200 sticky top-24 rounded-lg overflow-hidden shadow-sm">
              <div className="p-4 border-b border-slate-100 bg-slate-50">
                <h3 className="font-mono font-bold text-slate-900 uppercase text-xs tracking-widest">
                  Filter by Career
                </h3>
              </div>

              <div className="lg:hidden p-4">
                <select
                  className="w-full bg-white border border-slate-300 p-3 text-slate-900 font-mono text-xs uppercase focus:border-slate-900 outline-none rounded-md"
                  value={selectedCareerId}
                  onChange={e => selectCareer(e.target.value)}
                >
                  {careerOptions.map(option => (
                    <option key={option.id} value={option.id}>
                      {option.title}
                    </option>
                  ))}
                </select>
              </div>

              <ul className="hidden lg:block p-2">
                {careerOptions.map(option => (
                  <li key={option.id}>
                    <button
                      onClick={() => selectCareer(option.id)}
                      className={`w-full text-left px-4 py-3 text-xs font-mono uppercase tracking-wide transition-all duration-200 rounded-md mb-1 ${
                        selectedCareerId === option.id
                          ? 'bg-slate-900 text-white font-bold shadow-md'
                          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      {selectedCareerId === option.id && (
                        <i className="fa-solid fa-chevron-right text-[10px] mr-2 text-tech-accent" />
                      )}
                      {option.title}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Grid */}
          <div className="lg:w-3/4 flex flex-col min-h-[600px]">
            <AnimatePresence mode="sync">
              <motion.div
                key={`${currentPage}-${selectedCareerId}-${searchTerm}`}
                className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
              >
                {currentResources.map(resource => (
                    <ResourceCard
                      key={resource.url}
                      resource={resource}
                      selectedCareerId={selectedCareerId}
                      getIconForType={getIconForType}
                    />
                  ))}
              </motion.div>
            </AnimatePresence>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-auto flex justify-center items-center space-x-2 pb-8">
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-3 border rounded-md font-mono text-xs uppercase tracking-wider transition-colors font-bold ${
                    currentPage === 1
                      ? 'border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50'
                      : 'border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white bg-white'
                  }`}
                >
                  Prev
                </button>

                <div className="flex space-x-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      onClick={() => handlePageChange(page)}
                      className={`w-10 h-10 border rounded-md font-mono text-sm flex items-center justify-center transition-all font-bold ${
                        currentPage === page
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-500 border-slate-200 hover:border-slate-900 hover:text-slate-900'
                      }`}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-3 border rounded-md font-mono text-xs uppercase tracking-wider transition-colors font-bold ${
                    currentPage === totalPages
                      ? 'border-slate-200 text-slate-300 cursor-not-allowed bg-slate-50'
                      : 'border-slate-900 text-slate-900 hover:bg-slate-900 hover:text-white bg-white'
                  }`}
                >
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
