import React from 'react';
import { motion } from 'framer-motion';
import { CAREERS } from '../data/careers';
import type { ResourceType } from '../types';

interface Resource {
  url: string;
  type: ResourceType;
  platform: string;
  title: string;
  description: string;
  careerId: string;
}

interface ResourceCardProps {
  resource: Resource;
  selectedCareerId: string;
  getIconForType: (type: ResourceType) => React.ReactNode;
}

const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  selectedCareerId,
  getIconForType,
}) => {
  const careerName = CAREERS.find(c => c.id === resource.careerId)?.title;

  return (
    <motion.a
      key={resource.url}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.25 }}
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className="tech-card p-6 group flex flex-col h-full bg-white"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-5 pb-4 border-b border-slate-100">
        <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-slate-900">
          {getIconForType(resource.type)}
          <span>{resource.type}</span>
        </span>

        <span className="text-[10px] text-slate-500 font-mono font-bold uppercase bg-slate-50 border border-slate-200 px-2 py-0.5 rounded">
          {resource.platform}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-slate-900 font-sans uppercase mb-3 group-hover:text-tech-accent transition-colors leading-tight tracking-tight">
        {resource.title}
      </h3>

      {/* Description */}
      <p className="text-slate-600 text-sm mb-6 flex-1 line-clamp-3 leading-relaxed font-mono text-xs">
        {resource.description}
      </p>

      {/* Footer */}
      <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
        <span className="text-[10px] text-slate-400 font-mono uppercase tracking-widest truncate max-w-[60%]">
          {selectedCareerId === 'all' ? careerName : 'Related Career'}
        </span>

        <span className="text-slate-900 text-xs font-bold font-mono group-hover:text-tech-accent flex items-center ml-auto uppercase tracking-wide">
          Open Resource
          <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
        </span>
      </div>
    </motion.a>
  );
};

export default ResourceCard;
