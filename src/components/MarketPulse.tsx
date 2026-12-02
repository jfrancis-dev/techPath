import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CAREER_TRENDS, INSIGHTS } from '../data/marketTrends';
import { motion } from 'framer-motion';


const MarketPulse: React.FC = () => {
  const [selectedCareerId, setSelectedCareerId] = useState<string>(CAREER_TRENDS[0].id);

  const selectedCareer = useMemo(
    () => CAREER_TRENDS.find(s => s.id === selectedCareerId) || CAREER_TRENDS[0],
    [selectedCareerId]
  );

  // Graph Logic
  const graphData = selectedCareer.history;
  const maxCount =
    Math.max(...CAREER_TRENDS.flatMap(s => s.history.map(h => h.count))) * 1.1; // 10% buffer

  // Graph Dimensions
  const width = 800;
  const height = 350;
  const paddingX = 60;
  const paddingY = 40;

  const trendPath = graphData
    .map((d, index) => {
      const x = paddingX + (index / (graphData.length - 1)) * (width - paddingX * 2);
      const y = height - paddingY - (d.count / maxCount) * (height - paddingY * 2);
      return `${index === 0 ? "M" : "L"} ${x},${y}`;
    })
    .join(' ');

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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section className="py-24 bg-grid-pattern relative border-t border-slate-200">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
              <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
        >
          <div className="inline-block mb-4 text-xs font-mono font-bold tracking-widest text-tech-accent uppercase">
            // Market Insights
          </div>
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 font-sans tracking-tight mb-4 uppercase">
            Job Demand Trends
          </h2>
          <p className="text-slate-600 text-lg border-l-4 border-tech-accent pl-4 font-mono">
            See historical data and future projections for top IT roles.
          </p>
           </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 mb-24">
          {/* Left: Leaderboard */}
              <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-1 tech-card p-0 h-[400px] lg:h-[500px] flex flex-col overflow-hidden"
          >
            <div className="p-4 border-b border-slate-200 bg-slate-50">
              <h3 className="text-slate-900 font-bold font-mono uppercase text-xs tracking-wider flex justify-between items-center">
                <span>Careers List</span>
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              </h3>
            </div>
            <div className="flex-1 overflow-y-auto custom-scrollbar p-0 bg-white">
              {CAREER_TRENDS.map((career, index) => (
                <button
                  key={career.id}
                  type="button"
                  onClick={() => setSelectedCareerId(career.id)}
                  className={`w-full text-left p-4 flex items-center justify-between transition-all duration-200 border-b border-slate-100 font-mono text-xs uppercase cursor-pointer
                    ${
                      selectedCareerId === career.id
                        ? 'bg-slate-900 text-white'
                        : 'hover:bg-slate-50 text-slate-500 hover:text-slate-900'
                    }`}
                >
                  <div className="flex items-center">
                    <span
                      className={`font-bold mr-4 ${
                        selectedCareerId === career.id ? 'text-tech-accent' : 'text-slate-300'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="font-bold truncate">{career.name}</span>
                  </div>
                  {selectedCareerId === career.id && (
                    <i className="fa-solid fa-chevron-right text-tech-accent text-xs"></i>
                  )}
                </button>
              ))}
            </div>
           </motion.div>

          {/* Right: Graph */}
              <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 tech-card p-4 md:p-8 flex flex-col relative overflow-hidden bg-white"
          >
            {/* Header */}
            <div className="relative z-10 mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-b border-slate-100 pb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-2xl md:text-3xl font-black text-slate-900 font-sans uppercase mb-1 leading-none">
                    {selectedCareer.name}
                  </h3>
                  <Link
                    to={`/careers/${selectedCareer.id}`}
                    className="p-1 hover:bg-slate-100 rounded-lg group transition-colors"
                    title="View Full Protocol"
                  >
                    <i className="fa-solid fa-file-contract text-slate-300 group-hover:text-tech-accent text-lg transition-colors"></i>
                  </Link>
                </div>
                <span className="text-xs font-mono text-white bg-slate-900 px-2 py-1 uppercase tracking-widest font-bold">
                  {selectedCareer.category}
                </span>
              </div>
              <div className="text-left sm:text-right">
                <div className="text-3xl md:text-4xl font-bold text-tech-blue font-mono tracking-tighter">
                  {graphData[graphData.length - 1].count.toLocaleString()}
                </div>
                <div className="text-[10px] text-slate-400 font-mono uppercase tracking-widest">
                  Est. Listings (2026)
                </div>
              </div>
            </div>

            {/* Graph */}
            <div className="relative flex-grow w-full min-h-[300px] select-none bg-slate-50 border border-slate-100">
              <div className="absolute inset-0 bg-grid-pattern opacity-30"></div>

              <svg
                viewBox={`0 0 ${width} ${height}`}
                className="w-full h-full overflow-visible relative z-10"
                preserveAspectRatio="xMidYMid meet"
              >
                {[0, 0.25, 0.5, 0.75, 1].map(tick => (
                  <line
                    key={tick}
                    x1={paddingX}
                    y1={height - paddingY - tick * (height - paddingY * 2)}
                    x2={width - paddingX}
                    y2={height - paddingY - tick * (height - paddingY * 2)}
                    stroke="#cbd5e1"
                    strokeWidth="1"
                    strokeDasharray="4,4"
                  />
                ))}

            <motion.path 
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: "easeInOut" }}
                  d={trendPath}
                  fill="none"
                  stroke="#0f172a"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {graphData.map((d, index) => {
                  const x = paddingX + (index / (graphData.length - 1)) * (width - paddingX * 2);
                  const y = height - paddingY - (d.count / maxCount) * (height - paddingY * 2);
                  return (
                    <g key={index} className="group/point">
                      <circle cx={x} cy={y} r="20" fill="transparent" className="cursor-pointer" />
                                <motion.circle 
                                initial={{ scale: 0 }}
                                whileInView={{ scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + index * 0.1 }}
                        cx={x}
                        cy={y}
                        r="4"
                        fill="#ffffff"
                        stroke="#f97316"
                        strokeWidth="2"
                        className="transition-all duration-300 group-hover/point:r-6 group-hover/point:fill-tech-accent pointer-events-none"
                      />
                      <foreignObject
                        x={x - 50}
                        y={y - 70}
                        width="100"
                        height="60"
                        className="opacity-0 group-hover/point:opacity-100 transition-opacity pointer-events-none z-20"
                      >
                        <div className="bg-slate-900 text-white text-xs p-2 shadow-xl font-mono transform translate-y-1 text-center border border-tech-accent">
                          <div className="text-slate-400 text-[10px] uppercase mb-0.5">{d.period}</div>
                          <div className="font-bold">{d.count.toLocaleString()}</div>
                        </div>
                      </foreignObject>
                    </g>
                  );
                })}

                {graphData.map((d, index) => {
                  const isKeyYear =
                    d.period === '2015' ||
                    d.period === '2018' ||
                    d.period === '2021' ||
                    d.period === '2024' ||
                    d.period === '2026';
                  if (!isKeyYear) return null;
                  const x = paddingX + (index / (graphData.length - 1)) * (width - paddingX * 2);
                  return (
                    <text
                      key={index}
                      x={x}
                      y={height - 10}
                      fill="#64748b"
                      fontSize="12"
                      fontWeight="bold"
                      textAnchor="middle"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {d.period}
                    </text>
                  );
                })}

                <text
                  x={10}
                  y={height - paddingY}
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  alignmentBaseline="middle"
                >
                  0
                </text>
                <text
                  x={10}
                  y={paddingY}
                  fill="#94a3b8"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                  alignmentBaseline="middle"
                >
                  {Math.round(maxCount / 1000)}k
                </text>
              </svg>
            </div>

            <div className="mt-6 p-4 border-l-4 border-slate-900 bg-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <p className="text-xs md:text-sm text-slate-600 font-mono">
                <span className="font-bold text-slate-900 uppercase">Analysis:</span>{' '}
                {selectedCareer.description}
              </p>
              <Link
                to={`/careers/${selectedCareer.id}`}
                className="shrink-0 text-xs font-bold font-mono uppercase text-tech-accent hover:text-tech-primary transition-colors flex items-center group"
              >
                View Career Details{' '}
                <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
              </Link>
            </div>
            </motion.div>
        </div>

        {/* Market Insights Grid */}
        <div className="flex items-center mb-10">
          <div className="w-8 h-1 bg-tech-accent mr-4"></div>
          <h3 className="text-2xl font-black text-slate-900 font-mono uppercase tracking-tight">
            Trusted Sources
          </h3>
        </div>

              <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
  {INSIGHTS.map((insight, idx) => (
    <motion.a 
  key={idx}
       variants={item}
  href={insight.url}
  target="_blank"
  rel="noopener noreferrer"
  className="tech-card group flex flex-col h-full bg-white hover:bg-slate-50  relative p-4"
>
 {/* Image with Badges */}
{insight.image && (
  <div className="w-full h-32 md:h-40 relative overflow-hidden rounded-t">
    <img
      src={insight.image}
      alt={insight.title}
      className="w-full h-full object-cover object-center"
    />
    
    {/* Overlay badges */}
    <div className="absolute bottom-2 left-2 right-2 flex justify-between items-center px-2">
      <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-[#0ea5e9]/80 px-2 py-1 rounded font-mono">
      {insight.source}
      </span>
      <span className="text-[10px] font-bold uppercase tracking-widest text-white bg-slate-900/80 px-2 py-1 rounded font-mono">
        {insight.year}
      </span>
    </div>
  </div>
)}

  {/* Card Content */}
  <div className="px-4 flex flex-col flex-grow">
    <h4 className="text-lg font-bold text-slate-900 mb-3 group-hover:text-tech-accent transition-colors font-sans uppercase leading-tight">
      {insight.title}
    </h4>
    <p className="text-slate-600 text-sm leading-relaxed flex-grow font-mono text-xs">
      {insight.summary}
    </p>

    {/* Link */}
   <div className="mt-6 flex items-center justify-start">
                  <span className="text-xs font-bold text-slate-900 uppercase tracking-wide group-hover:underline decoration-tech-accent decoration-2 underline-offset-4 font-mono">
                     Read Article <i className="fa-solid fa-chevron-right ml-1 text-[10px]"></i>
                  </span>
               </div>
  </div>
   </motion.a>

  ))}
   </motion.div>

      </div>
    </section>
  );
};

export default MarketPulse;
