
import React, { useEffect, useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { analyzeCareerPath } from '../services/geminiService';
import type { Answer, AnalysisResult, UserProfile } from '../types';
import { CAREERS } from '../data/careers';

const Results: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  useEffect(() => {
    if (!location.state?.answers || !location.state?.profile) {
      navigate('/');
      return;
    }

    const fetchResults = async () => {
      try {
        const answers = location.state.answers as Answer[];
        const profile = location.state.profile as UserProfile;
        const data = await analyzeCareerPath(answers, profile);
        setResult(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [location.state, navigate]);

  const getCareerId = (title: string) => {
    return CAREERS.find(c => c.title === title)?.id;
  };

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-tech-bg relative overflow-hidden">
        <div className="relative mb-8">
           <div className="absolute inset-0 rounded-full blur-2xl bg-blue-100 animate-pulse-slow"></div>
           <div className="relative animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-slate-900 shadow-xl"></div>
        </div>
        <h2 className="text-3xl font-bold text-slate-900 font-mono animate-pulse">Processing Data...</h2>
        <div className="mt-4 space-y-2 font-mono text-sm text-slate-500 text-center">
          <p className="animate-fade-in" style={{ animationDelay: '0.2s' }}>// Connecting to Neural Network</p>
          <p className="animate-fade-in" style={{ animationDelay: '0.8s' }}>// Analyzing Career Compatibility</p>
          <p className="animate-fade-in" style={{ animationDelay: '1.5s' }}>// Compiling Report</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center text-center bg-tech-bg">
        <div>
          <h2 className="text-2xl font-bold text-red-600 font-mono">Error: Analysis Failed</h2>
          <Link to="/assessment" className="text-tech-primary hover:text-slate-900 mt-4 block font-mono underline">Reboot Assessment</Link>
        </div>
      </div>
    );
  }

  const topCareerId = result.recommendations.length > 0 ? getCareerId(result.recommendations[0].title) : null;
  const userName = (location.state?.profile as UserProfile)?.name || "User";

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-tech-bg bg-grid-pattern">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16 animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 mb-6 text-xs font-mono font-bold tracking-widest text-green-700 uppercase bg-green-50 rounded-full border border-green-200 shadow-sm">
            Analysis Complete
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-6xl font-mono tracking-tight mb-6">
            Results for <span className="text-transparent bg-clip-text bg-gradient-to-r from-tech-primary to-tech-secondary">{userName}</span>
          </h1>
          <div className="bg-white p-6 md:p-8 rounded-2xl max-w-4xl mx-auto text-left relative shadow-lg border border-slate-200">
             <div className="absolute -left-2 -top-2 w-4 h-4 border-l-2 border-t-2 border-slate-900"></div>
             <div className="absolute -right-2 -bottom-2 w-4 h-4 border-r-2 border-b-2 border-slate-900"></div>
             <p className="text-lg md:text-xl text-slate-700 leading-relaxed font-normal">
              "{result.summary}"
             </p>
          </div>
        </div>

        {/* Strategic Insight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            
            {/* Unfair Advantage */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xl relative group overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 opacity-50 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative z-10 p-8 flex flex-col h-full">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 bg-indigo-50 rounded-lg border border-indigo-100">
                             <i className="fa-solid fa-bolt text-indigo-600 text-lg"></i>
                        </div>
                        <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest font-mono">Unfair Advantage</h2>
                    </div>
                    <h3 className="text-2xl font-bold text-slate-900 mb-3 font-mono">{result.unfairAdvantage.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-sm flex-grow">
                        {result.unfairAdvantage.description}
                    </p>
                </div>
            </div>

            {/* Roadblock Analysis */}
            <div className="bg-white rounded-2xl p-8 border border-red-100 shadow-lg relative overflow-hidden flex flex-col">
                 <div className="absolute top-0 right-0 w-40 h-40 bg-red-50 rounded-full blur-3xl -mr-20 -mt-20"></div>
                 <div className="relative z-10">
                    <div className="flex items-center space-x-3 mb-4">
                        <div className="p-2 bg-red-50 rounded-lg border border-red-100">
                            <i className="fa-solid fa-triangle-exclamation text-red-500 text-lg"></i>
                        </div>
                        <h2 className="text-sm font-bold text-red-500 uppercase tracking-widest font-mono">Detected Risk</h2>
                    </div>
                    <div className="mb-6">
                        <p className="text-slate-700 text-sm font-medium">{result.roadblockAnalysis.roadblock}</p>
                    </div>
                    <div className="mt-auto pt-4 border-t border-slate-100">
                         <h3 className="font-bold text-green-600 mb-1 flex items-center font-mono text-xs uppercase tracking-wide">
                            <i className="fa-solid fa-check mr-2"></i> Mitigation Strategy Outcome
                        </h3>
                        <p className="text-slate-500 text-sm italic">
                            "{result.roadblockAnalysis.potentialOutcome}"
                        </p>
                    </div>
                </div>
            </div>
        </div>

        <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="text-2xl font-bold text-slate-900 font-mono">Top Recommendation</h2>
        </div>

        {/* Top Recommendation (Featured) */}
        {result.recommendations.length > 0 && (
            <div className="mb-16 relative group animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                <div className="relative bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-2xl">
                    <div className="grid md:grid-cols-12 gap-0">
                        
                        {/* Left Side: Main Info */}
                        <div className="md:col-span-8 p-8 md:p-10 border-b md:border-b-0 md:border-r border-slate-100">
                            <div className="flex items-center space-x-4 mb-6">
                                <span className="bg-slate-900 text-white px-3 py-1 rounded-md font-mono text-xs font-bold uppercase tracking-wider shadow-md">
                                    Best Match
                                </span>
                                <span className="text-slate-500 text-sm font-mono flex items-center font-bold">
                                    <span className="w-2 h-2 rounded-full bg-green-500 mr-2"></span>
                                    {result.recommendations[0].matchPercentage}% Compatibility
                                </span>
                            </div>
                            
                            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 font-mono mb-4">
                                {result.recommendations[0].title}
                            </h2>
                            <p className="text-lg text-slate-600 font-normal mb-8 leading-relaxed">
                                {result.recommendations[0].description}
                            </p>
                            
                            <div className="bg-blue-50 rounded-xl p-5 border border-blue-100 mb-8">
                                <h4 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-2 font-mono">Why this fits you</h4>
                                <p className="text-slate-700 text-sm leading-relaxed">
                                    {result.recommendations[0].reasoning}
                                </p>
                            </div>

                            {topCareerId && (
                                <Link to={`/careers/${topCareerId}`} className="inline-flex items-center text-tech-primary font-bold font-mono uppercase tracking-wide hover:text-slate-900 transition-colors group/link">
                                    Execute Roadmap <i className="fa-solid fa-arrow-right ml-2 transform group-hover/link:translate-x-1 transition-transform"></i>
                                </Link>
                            )}
                        </div>

                        {/* Right Side: Stats */}
                        <div className="md:col-span-4 bg-slate-50 p-8 md:p-10 flex flex-col justify-center space-y-8">
                             <div>
                                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Estimated Entry Salary</h3>
                                <p className="text-xl font-bold text-slate-900 font-mono">{result.recommendations[0].avgSalary}</p>
                             </div>

                             <div>
                                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-2 font-mono">Difficulty Level</h3>
                                <div className="flex items-center space-x-2">
                                     <span className={`w-3 h-3 rounded-full ${result.recommendations[0].difficulty === 'High' ? 'bg-red-500' : result.recommendations[0].difficulty === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`}></span>
                                     <span className="text-slate-900 font-mono font-bold">{result.recommendations[0].difficulty}</span>
                                </div>
                             </div>

                             <div>
                                <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-3 font-mono">Core Dependencies</h3>
                                <div className="flex flex-wrap gap-2">
                                    {result.recommendations[0].skillsNeeded.map(skill => (
                                        <span key={skill} className="px-2.5 py-1 bg-white border border-slate-300 rounded text-xs text-slate-700 font-mono font-medium">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                             </div>
                        </div>
                    </div>
                </div>
            </div>
        )}

        <div className="border-b border-slate-200 pb-4 mb-8">
            <h2 className="text-xl font-bold text-slate-900 font-mono">Alternative Paths</h2>
        </div>

        {/* Secondary Recommendations */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            {result.recommendations.slice(1).map((career, idx) => {
                const careerId = getCareerId(career.title);
                return (
                    <div key={idx} className="glass-card rounded-2xl overflow-hidden hover:border-slate-400 transition-all group flex flex-col bg-white">
                        <div className="p-8 flex-1">
                            <div className="flex justify-between items-start mb-4">
                                <h3 className="text-xl font-bold text-slate-900 font-mono group-hover:text-tech-primary transition-colors">{career.title}</h3>
                                <span className="text-slate-600 text-xs font-mono font-bold bg-slate-100 px-2 py-1 rounded border border-slate-200">{career.matchPercentage}% Match</span>
                            </div>
                            <p className="text-slate-500 text-sm mb-6 line-clamp-3 leading-relaxed">{career.description}</p>
                            
                            <div className="space-y-3">
                                <div>
                                    <span className="text-xs uppercase text-slate-400 font-bold tracking-wider font-mono">Difficulty</span>
                                    <div className="mt-2 w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full ${career.difficulty === 'High' ? 'bg-red-500 w-3/4' : career.difficulty === 'Medium' ? 'bg-yellow-500 w-1/2' : 'bg-green-500 w-1/4'}`}></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="bg-slate-50 px-8 py-4 border-t border-slate-100 flex justify-between items-center">
                             <p className="text-xs text-slate-500 italic flex-1 mr-4 truncate">"{career.reasoning}"</p>
                             {careerId && (
                                <Link to={`/careers/${careerId}`} className="text-slate-900 text-xs font-bold font-mono uppercase hover:text-tech-primary whitespace-nowrap">
                                    View Details
                                </Link>
                             )}
                        </div>
                    </div>
                )
            })}
        </div>

        {/* CTA Footer */}
        <div className="mt-24 text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-8 font-mono">Ready to initialize your path?</h3>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
                 <Link to="/assessment" className="inline-flex items-center justify-center px-8 py-3 border border-slate-300 rounded-lg text-slate-600 bg-white hover:bg-slate-50 hover:text-slate-900 font-mono font-bold transition-colors shadow-sm">
                    Restart Process
                </Link>
                <Link to="/careers" className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-bold rounded-lg text-white bg-slate-900 hover:bg-slate-800 font-mono shadow-lg">
                    Browse Full Catalog
                </Link>
            </div>
        </div>

      </div>
    </div>
  );
};

export default Results;
