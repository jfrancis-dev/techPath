import React, { useEffect, useState, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import type { AnalysisResult, CareerRecommendation } from '../types';
import { CAREERS } from '../data/careers';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import html2canvas from 'html2canvas';
import { jsPDF } from 'jspdf';
import { api } from '../services/api';

const Results: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const reportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!id) {
      navigate('/assessment');
      return;
    }

    const fetchResults = async () => {
      try {
        setLoading(true);
        const data = await api.getResults(id); // fetch from backend
        setResult(data);
        setError(null);
      } catch (err: any) {
        console.error("API Fetch Error", err);
        setError("Session not found or expired. Please restart the assessment.");
        setResult(null);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [id, navigate]);

  const handleSavePdf = async () => {
    if (!reportRef.current || !result) return;
    setIsGeneratingPdf(true);

    try {
      const element = reportRef.current;
      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#f8fafc',
        windowWidth: element.scrollWidth,
        windowHeight: element.scrollHeight
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const imgHeightInPdf = (imgHeight * pdfWidth) / imgWidth;
      let heightLeft = imgHeightInPdf;
      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeightInPdf);
      heightLeft -= pdfHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeightInPdf;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, pdfWidth, imgHeightInPdf);
        heightLeft -= pdfHeight;
      }

      pdf.save(`My_TechPath_Result.pdf`);
    } catch (err) {
      console.error("PDF Error", err);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const container: Variants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.15 } }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-tech-bg bg-grid-pattern">
        <div className="w-20 h-20 border-4 border-slate-200 border-t-tech-accent rounded-full animate-spin mb-8"></div>
        <h2 className="text-xl font-bold text-slate-900 font-mono animate-pulse uppercase tracking-widest">
          GET /api/results/{id?.substring(0, 6)}...
        </h2>
        <p className="mt-4 text-slate-500 font-mono text-xs uppercase tracking-widest">Fetching your career analysis...</p>
      </div>
    );
  }

  if (error || !result) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-tech-bg bg-grid-pattern">
        <div className="tech-card p-12 bg-white text-center max-w-md">
          <i className="fa-solid fa-triangle-exclamation text-red-500 text-5xl mb-6"></i>
          <h2 className="text-2xl font-bold text-slate-900 font-mono uppercase mb-4">Session Not Found</h2>
          <p className="text-slate-500 font-mono text-xs mb-8">{error}</p>
          <Link to="/assessment" className="btn-tech-primary px-8 py-4 text-xs block">Restart Assessment</Link>
        </div>
      </div>
    );
  }

  const primaryRec = result.recommendations[0];
  const secondaryRecs = result.recommendations.slice(1);

  return (
    <motion.div ref={reportRef} variants={container} initial="hidden" animate="show" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-tech-bg bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        {/* Header & PDF button */}
        <motion.div variants={item} className="text-center mb-16">
          <div className="flex justify-between items-center mb-6 max-w-4xl mx-auto">
            <div className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-widest bg-white border border-slate-100 px-3 py-1">
              SESSION_ID: {id}
            </div>
            <button onClick={handleSavePdf} disabled={isGeneratingPdf} data-html2canvas-ignore="true" className="btn-tech-outline px-4 py-2 text-xs flex items-center bg-white shadow-sm">
              {isGeneratingPdf ? 'Preparing PDF...' : 'Download My Result'}
            </button>
          </div>

          <h1 className="text-4xl md:text-5xl font-black text-slate-900 font-sans tracking-tighter uppercase mb-8">
            Your Professional <span className="text-slate-900 underline decoration-tech-accent decoration-4 underline-offset-4">Blueprint</span>
          </h1>

          <div className="tech-card p-8 bg-white max-w-4xl mx-auto text-left relative">
            <div className="absolute top-0 left-0 bg-slate-900 text-white text-[10px] font-mono px-3 py-1 uppercase font-bold tracking-widest">Executive Summary</div>
            <p className="text-base md:text-lg text-slate-700 leading-relaxed font-mono mt-6 italic">"{result.summary}"</p>
          </div>
        </motion.div>

        {/* Unfair Advantage & Roadblocks */}
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <div className="tech-card bg-white p-8">
            <h3 className="font-mono font-bold text-slate-900 uppercase text-xs tracking-widest mb-4">
              <i className="fa-solid fa-star text-tech-accent mr-2"></i> Your Secret Weapon
            </h3>
            <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase">{result.unfairAdvantage.title}</h3>
            <p className="text-slate-600 text-sm font-mono">{result.unfairAdvantage.description}</p>
          </div>

          <div className="tech-card bg-white p-8 border-red-200">
            <h3 className="font-mono font-bold text-red-700 uppercase text-xs tracking-widest mb-4">
              <i className="fa-solid fa-lightbulb mr-2"></i> Things to Work On
            </h3>
            <p className="text-slate-900 font-bold text-lg mb-4 uppercase">{result.roadblockAnalysis.roadblock}</p>
            <div className="bg-slate-50 p-4 border-l-4 border-tech-accent">
              <p className="text-slate-600 text-xs font-mono italic">{result.roadblockAnalysis.potentialOutcome}</p>
            </div>
          </div>
        </motion.div>

        {/* Primary Match */}
        {primaryRec && (
          <motion.div variants={item} className="mb-20 relative">
            <div className="tech-card bg-white overflow-hidden shadow-2xl">
              <div className="bg-slate-900 text-white px-6 py-2 flex justify-between items-center">
                <span className="font-mono text-[10px] uppercase font-bold text-tech-accent">Top Recommendation</span>
              </div>
              <div className="grid md:grid-cols-12 gap-0">
                <div className="md:col-span-8 p-8 md:p-12 border-b md:border-b-0 md:border-r border-slate-100">
                  <span className="bg-green-100 text-green-800 px-3 py-1 font-mono text-xs font-bold uppercase mb-6 inline-block">
                    {primaryRec.matchPercentage}% Compatibility
                  </span>
                  <h2 className="text-4xl md:text-5xl font-black text-slate-900 font-sans uppercase mb-6 tracking-tight leading-none">
                    {primaryRec.title}
                  </h2>
                  <p className="text-lg text-slate-600 mb-8 leading-relaxed font-mono text-sm border-l-2 border-slate-200 pl-4">
                    {primaryRec.description}
                  </p>
                  <div className="bg-slate-50 p-6 border border-slate-100 mb-8">
                    <p className="text-slate-700 text-sm leading-relaxed font-mono italic">"{primaryRec.reasoning}"</p>
                  </div>
                </div>
                <div className="md:col-span-4 bg-slate-50 p-8 md:p-10 flex flex-col justify-center space-y-10">
                 <div>
                      <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-2 font-mono">Market Compensation(Metro/Province)</h3>
                      <p className="text-lg font-bold text-slate-900 font-mono">
                         {primaryRec.avgSalaryMetro && primaryRec.avgSalaryProvince
  ? `${primaryRec.avgSalaryMetro} / ${primaryRec.avgSalaryProvince}`
  : 'N/A'}
                      </p>
                  </div>

                  <div>
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-4 font-mono">Learning Curve</h3>
                    <span className="text-slate-900 font-mono font-bold uppercase text-sm">{primaryRec.difficulty}</span>
                  </div>
                  <div>
                    <h3 className="text-[10px] font-bold text-slate-400 uppercase mb-4 font-mono">Core Tech Stack</h3>
                    <div className="flex flex-col gap-2">
                      {primaryRec.skillsNeeded.map(skill => (
                        <div key={skill} className="flex items-center">
                          <i className="fa-solid fa-check text-tech-accent text-[10px] mr-2"></i>
                          <span className="text-xs text-slate-700 font-mono font-bold uppercase">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Alternative Trajectories */}
        {secondaryRecs.length > 0 && (
          <>
            <motion.div variants={item} className="flex items-center mb-8">
              <h2 className="text-xl font-black text-slate-900 font-sans uppercase tracking-tight">Alternative Trajectories</h2>
              <div className="h-px bg-slate-200 flex-1 ml-4"></div>
            </motion.div>

            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {secondaryRecs.map((rec, index) => (
                <div key={index} className="tech-card bg-white p-8 flex flex-col hover:border-tech-accent transition-colors">
                  <div className="flex justify-between items-start mb-6">
                    <span className="bg-slate-100 text-slate-600 px-2 py-0.5 font-mono text-[9px] font-bold uppercase border border-slate-200">
                      {rec.matchPercentage}% Match
                    </span>
                    <span className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">Path Option 0{index + 2}</span>
                  </div>

                  <h3 className="text-2xl font-black text-slate-900 font-sans uppercase mb-4 tracking-tight leading-none">
                    {rec.title}
                  </h3>
                  <p className="text-xs text-slate-600 font-mono leading-relaxed mb-6 flex-grow">
                    {rec.reasoning}
                  </p>

                  <div className="space-y-4 mb-6 pt-4 border-t border-slate-50">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Difficulty</span>
                      <span className="text-[9px] font-mono text-slate-900 uppercase font-bold">{rec.difficulty}</span>
                    </div>
                    <div className="flex justify-between items-center">
                        <span className="text-[9px] font-mono text-slate-400 uppercase font-bold">Salary Range</span>
                        <span className="text-[9px] font-mono text-slate-900 uppercase font-bold">
                            {rec.avgSalaryMetro ? rec.avgSalaryMetro : 'N/A'}
                        </span>
                    </div>

                  </div>
                </div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default Results;
