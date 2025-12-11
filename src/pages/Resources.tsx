
import React, { useState, useEffect } from 'react';
import { CAREERS } from '../data/careers';
import { RESOURCES } from '../data/resources';
import type { ResourceType } from '../types';

const ITEMS_PER_PAGE = 6;

const Resources: React.FC = () => {
  const [selectedCareerId, setSelectedCareerId] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Group careers for dropdown/sidebar
  const careerOptions = [
    { id: 'all', title: 'All Resources' },
    ...CAREERS.map(c => ({ id: c.id, title: c.title }))
  ];

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCareerId, searchTerm]);

  // Filtering Logic
  const filteredResources = RESOURCES.filter(r => {
    const matchesCareer = selectedCareerId === 'all' || r.careerId === selectedCareerId;
    const matchesSearch = r.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          r.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          r.platform.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCareer && matchesSearch;
  });

  // Pagination Logic
  const totalPages = Math.ceil(filteredResources.length / ITEMS_PER_PAGE);
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const currentResources = filteredResources.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setCurrentPage(newPage);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const getIconForType = (type: ResourceType) => {
    switch (type) {
      case 'Video':
        return <i className="fa-solid fa-circle-play text-lg"></i>;
      case 'Course':
        return <i className="fa-solid fa-graduation-cap text-lg"></i>;
      case 'Documentation':
        return <i className="fa-solid fa-book-open text-lg"></i>;
      case 'Practice':
        return <i className="fa-solid fa-code text-lg"></i>;
    }
  };

  const getTypeColor = (type: ResourceType) => {
    switch (type) {
      case 'Video': return 'text-red-600 bg-red-50 border-red-200';
      case 'Course': return 'text-yellow-600 bg-yellow-50 border-yellow-200';
      case 'Documentation': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Practice': return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-tech-bg">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
            <div className="inline-block px-3 py-1 mb-4 text-xs font-mono font-bold tracking-wider text-tech-primary uppercase bg-white rounded-full border border-tech-primary/30 shadow-sm">
              Open Source Knowledge
            </div>
            <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl font-mono tracking-tight">Learning Repository</h1>
            <p className="mt-4 text-xl text-slate-600 max-w-2xl mx-auto font-normal leading-relaxed">
              Curated, high-quality free resources to upgrade your source code.
            </p>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-12 relative z-10 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <i className="fa-solid fa-magnifying-glass text-slate-400"></i>
          </div>
          <input
            type="text"
            className="block w-full pl-11 pr-4 py-4 border border-slate-300 rounded-xl leading-5 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:border-tech-primary focus:ring-1 focus:ring-tech-primary sm:text-sm font-mono shadow-md transition-all"
            placeholder="Search keywords (e.g., 'React', 'Security', 'Beginner')..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
            
            {/* Sidebar / Filter */}
            <div className="lg:w-1/4 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                <div className="glass-card rounded-xl p-5 sticky top-24 bg-white border border-slate-200">
                    <h3 className="font-mono font-bold text-slate-500 mb-4 uppercase text-xs tracking-widest border-b border-slate-100 pb-2">Filter by Path</h3>
                    
                    {/* Mobile Dropdown */}
                    <div className="lg:hidden mb-4">
                        <select 
                            className="w-full bg-slate-50 border border-slate-300 rounded-lg p-3 text-slate-700 font-mono focus:border-tech-primary focus:ring-1 focus:ring-tech-primary outline-none"
                            value={selectedCareerId}
                            onChange={(e) => setSelectedCareerId(e.target.value)}
                        >
                            {careerOptions.map(option => (
                                <option key={option.id} value={option.id}>{option.title}</option>
                            ))}
                        </select>
                    </div>

                    {/* Desktop Sidebar */}
                    <ul className="hidden lg:block space-y-1">
                        {careerOptions.map((option) => (
                            <li key={option.id}>
                                <button
                                    onClick={() => setSelectedCareerId(option.id)}
                                    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-mono transition-all duration-200 font-medium ${
                                        selectedCareerId === option.id 
                                        ? 'bg-blue-50 text-tech-primary border border-blue-200 shadow-sm font-bold' 
                                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                                    }`}
                                >
                                    {option.title}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Content Grid */}
            <div className="lg:w-3/4 flex flex-col min-h-[600px] animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                {currentResources.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                        {currentResources.map((resource, idx) => {
                            const careerName = CAREERS.find(c => c.id === resource.careerId)?.title;

                            return (
                                <a 
                                    key={idx} 
                                    href={resource.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="glass-card rounded-xl p-6 hover:border-slate-300 hover:-translate-y-1 transition-all group flex flex-col h-full hover:shadow-lg bg-white"
                                >
                                    <div className="flex justify-between items-start mb-5">
                                        <span className={`inline-flex items-center px-2.5 py-1 rounded text-[10px] font-mono font-bold uppercase tracking-wider border ${getTypeColor(resource.type)}`}>
                                            {getIconForType(resource.type)}
                                            <span className="ml-2">{resource.type}</span>
                                        </span>
                                        <span className="text-xs text-slate-400 font-mono font-bold">{resource.platform}</span>
                                    </div>
                                    
                                    <h3 className="text-lg font-bold text-slate-900 font-mono mb-3 group-hover:text-tech-primary transition-colors leading-snug">
                                        {resource.title}
                                    </h3>
                                    
                                    <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3 leading-relaxed border-b border-slate-100 pb-4">
                                        {resource.description}
                                    </p>
                                    
                                    <div className="flex items-center justify-between mt-auto">
                                       {selectedCareerId === 'all' && (
                                            <span className="text-[10px] text-slate-500 font-mono truncate max-w-[60%] bg-slate-100 px-2 py-1 rounded font-bold">
                                                {careerName}
                                            </span>
                                        )}
                                        <span className="text-slate-900 text-xs font-bold font-mono group-hover:text-tech-primary flex items-center ml-auto uppercase tracking-wide">
                                            Access Resource <i className="fa-solid fa-arrow-right ml-1 group-hover:translate-x-1 transition-transform"></i>
                                        </span>
                                    </div>
                                </a>
                            );
                        })}
                    </div>

                    {/* Pagination Controls */}
                    {totalPages > 1 && (
                      <div className="mt-auto flex justify-center items-center space-x-2 pb-8">
                        <button
                          onClick={() => handlePageChange(currentPage - 1)}
                          disabled={currentPage === 1}
                          className={`px-4 py-2 border rounded-lg font-mono text-xs uppercase tracking-wider transition-colors ${
                            currentPage === 1 
                            ? 'border-slate-200 text-slate-400 cursor-not-allowed bg-slate-50' 
                            : 'border-slate-300 text-slate-600 hover:bg-white hover:text-slate-900 bg-white'
                          }`}
                        >
                          Prev
                        </button>
                        
                        <div className="flex space-x-1">
                           {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                             <button
                               key={page}
                               onClick={() => handlePageChange(page)}
                               className={`w-9 h-9 rounded-lg border font-mono text-sm flex items-center justify-center transition-all ${
                                 currentPage === page
                                   ? 'bg-slate-900 text-white border-slate-900 font-bold shadow-md'
                                   : 'bg-white text-slate-500 border-slate-300 hover:border-slate-400 hover:text-slate-900'
                               }`}
                             >
                               {page}
                             </button>
                           ))}
                        </div>

                        <button
                          onClick={() => handlePageChange(currentPage + 1)}
                          disabled={currentPage === totalPages}
                          className={`px-4 py-2 border rounded-lg font-mono text-xs uppercase tracking-wider transition-colors ${
                            currentPage === totalPages 
                            ? 'border-slate-200 text-slate-400 cursor-not-allowed bg-slate-50' 
                            : 'border-slate-300 text-slate-600 hover:bg-white hover:text-slate-900 bg-white'
                          }`}
                        >
                          Next
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                    <div className="text-center py-24 text-slate-500 border border-dashed border-slate-300 rounded-xl bg-slate-50">
                        <i className="fa-solid fa-folder-open text-4xl text-slate-400 mb-4"></i>
                        <p className="text-lg font-mono text-slate-600">No resources found.</p>
                        <p className="text-sm mt-2">Try adjusting your search terms or filter.</p>
                    </div>
                )}
            </div>
        </div>

      </div>
    </div>
  );
};

export default Resources;
