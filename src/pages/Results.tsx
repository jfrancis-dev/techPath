import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import type { AnalysisResult, CareerRecommendation } from '../types';
import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { api } from '../services/api';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { AssessmentPDF } from '../components/AssessmentPDF';

// Small reusable components
const ExecutiveSummary: React.FC<{ summary: string }> = ({ summary }) => (
  <div className="tech-card p-8 bg-white max-w-4xl mx-auto text-left relative mb-16">
    <div className="absolute top-0 left-0 bg-slate-900 text-white text-[10px] font-mono px-3 py-1 uppercase font-bold tracking-widest">
      Executive Summary
    </div>
    <p className="text-base md:text-lg text-black leading-relaxed font-mono mt-6 italic">"{summary}"</p>
  </div>
);

const SecretWeaponCard: React.FC<{ title: string; description: string }> = ({ title, description }) => (
  <div className="tech-card bg-white p-8">
    <h3 className="font-mono font-bold text-slate-900 uppercase text-xs tracking-widest mb-4">
      <i className="fa-solid fa-star text-tech-accent mr-2"></i> Your Secret Weapon
    </h3>
    <h3 className="text-2xl font-bold text-slate-900 mb-4 uppercase">{title}</h3>
    <p className="text-slate-600 text-sm font-mono">{description}</p>
  </div>
);

const RoadblockCard: React.FC<{ roadblock: string; potentialOutcome: string }> = ({ roadblock, potentialOutcome }) => (
  <div className="tech-card bg-white p-8 border-red-200">
    <h3 className="font-mono font-bold text-red-700 uppercase text-xs tracking-widest mb-4">
      <i className="fa-solid fa-lightbulb mr-2"></i> Things to Work On
    </h3>
    <p className="text-slate-900 font-bold text-lg mb-4 uppercase">{roadblock}</p>
    <div className="bg-slate-50 p-4 border-l-4 border-tech-accent">
      <p className="text-slate-600 text-xs font-mono italic">{potentialOutcome}</p>
    </div>
  </div>
);

const RecommendationCard: React.FC<{ rec: CareerRecommendation; isTop?: boolean; index?: number }> = ({ rec, isTop = false, index }) => (
  <div
    className={`bg-white tech-card shadow-md p-8 flex flex-col transition-transform duration-300  mb-4 ${
      !isTop ? ' border border-transparent' : 'border border-tech-accent'
    }`}
  >
    {/* Top Badge */}
    {isTop && (
      <div className="bg-tech-accent text-white px-4 py-1 rounded-full w-max text-[10px] font-bold uppercase mb-4">
        Top Recommendation
      </div>
    )}

    {/* Match & Path */}
    <div className="flex justify-between items-center mb-6">
      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-[10px] font-bold uppercase">
        {rec.matchPercentage}% Compatibility
      </span>
      {!isTop && (
        <span className="text-[10px] font-semibold text-slate-700 uppercase tracking-wider">
          Path Option 0{index}
        </span>
      )}
    </div>

    {/* Title */}
    <h3 className="text-2xl md:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight leading-snug">
      {rec.title}
    </h3>

    {/* Reasoning */}
    <p className="text-slate-600 text-sm md:text-base font-mono mb-6 leading-relaxed border-l-2 border-slate-200 pl-4 italic">
      "{rec.reasoning}"
    </p>

    {/* Divider */}
    <div className="border-t border-slate-100 pt-4 space-y-3">
      {/* Difficulty */}
      <div className="flex justify-between items-center">
        <span className="text-xs font-semibold text-slate-700 uppercase">Difficulty</span>
        <span className="text-xs font-bold text-slate-900 uppercase">{rec.difficulty}</span>
      </div>

      {/* Salary */}
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
  <span className="text-xs font-semibold text-slate-700 uppercase">Salary Range</span>
  <div className="flex flex-wrap gap-2 mt-1 sm:mt-0">
    <span className="text-slate-900 font-mono font-bold uppercase text-sm">
      {rec.avgSalaryMetro ? rec.avgSalaryMetro : 'N/A'} (Metro)
    </span>
    <span className="text-slate-900 font-mono font-bold uppercase text-sm">
      {rec.avgSalaryProvince ? rec.avgSalaryProvince : 'N/A'} (Province)
    </span>
  </div>
</div>



      {/* Core Skills */}
      {rec.skillsNeeded && rec.skillsNeeded.length > 0 && (
        <div>
          <span className="text-xs font-semibold text-slate-700 uppercase mb-1 block font-mono">Core Skills</span>
          <div className="flex flex-wrap gap-2 font-mono">
            {rec.skillsNeeded.map((skill) => (
              <span key={skill} className="bg-slate-100 text-slate-900 text-xs font-bold px-2 py-1 rounded-full uppercase">
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  </div>
);

const Results: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const container: Variants = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.15 } } };
  const item: Variants = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

useEffect(() => {
  if (!id) {
    navigate('/assessment');
    return;
  }

  const fetchResults = async () => {
    try {
      setLoading(true);
      const data = await api.getResults(id); // TS knows id is string
      setResult(data);
      setError(null);
    } catch (err: any) {
      console.error(err);
      setError("Session not found or expired. Please restart the assessment.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  fetchResults();
}, [id, navigate]);


  if (loading)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-tech-bg bg-grid-pattern">
        <div className="w-20 h-20 border-4 border-slate-200 border-t-tech-accent rounded-full animate-spin mb-8"></div>
        <p className="mt-4 text-slate-500 font-mono text-xs uppercase tracking-widest">Fetching your career analysis...</p>
      </div>
    );

  if (error || !result)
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

  const [primaryRec, ...secondaryRecs] = result.recommendations;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-tech-bg bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
      {/* Header */}
      <motion.div variants={item} className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black text-slate-900 font-sans tracking-tighter uppercase mb-4">
          Your Professional <span className="text-slate-900 underline decoration-tech-accent decoration-4 underline-offset-4">Blueprint</span>
        </h1>

        {/* Download PDF Button */}
        {result && (
          <PDFDownloadLink
            document={<AssessmentPDF result={result} />}
            fileName={`TechPath_Report_${id}.pdf`}
            className="btn-tech-primary px-6 py-3 text-xs mb-6 inline-block"
          >
            {({ loading }) => (loading ? 'Preparing PDF...' : 'Download Assessment Report')}
          </PDFDownloadLink>
        )}

        <ExecutiveSummary summary={result.summary} />
      </motion.div>


        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <SecretWeaponCard title={result.unfairAdvantage.title} description={result.unfairAdvantage.description} />
          <RoadblockCard roadblock={result.roadblockAnalysis.roadblock} potentialOutcome={result.roadblockAnalysis.potentialOutcome} />
        </motion.div>

        {/* Primary Recommendation */}
        {primaryRec && <RecommendationCard rec={primaryRec} isTop />}

        {/* Alternative Trajectories */}
        {secondaryRecs.length > 0 && (
          <>
            <motion.div variants={item} className="flex items-center mb-8">
              <h2 className="text-xl font-black text-slate-900 font-sans uppercase tracking-tight">Alternative Trajectories</h2>
              <div className="h-px bg-slate-200 flex-1 ml-4"></div>
            </motion.div>
            <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              {secondaryRecs.map((rec, idx) => (
                <RecommendationCard key={idx} rec={rec} index={idx + 2} />
              ))}
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
};

export default Results;
