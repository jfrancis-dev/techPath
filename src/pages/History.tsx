import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * FIXED IMPORTS: 
 * The relative paths have been adjusted to ensure they resolve correctly 
 * within the project structure for the API service and Auth context.
 */
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

/**
 * Interface representing the full Assessment entity from the backend.
 * This structure matches the JSON object provided in your latest update.
 */
interface AssessmentEntry {
  id: number; 
  userId: number;
  createdAt: string;
  analysisResult: {
    summary: string;
    unfairAdvantage: { title: string; description: string };
    roadblockAnalysis: { roadblock: string; potentialOutcome: string };
    recommendations: Array<{
      title: string;
      matchPercentage: number;
      description: string;
      reasoning: string;
      skillsNeeded: string[];
      avgSalaryMetro: string;
      avgSalaryProvince: string;
      difficulty: string;
    }>;
  };
}

/**
 * History Component
 * Displays the user's latest career assessment result and profile overview.
 */
const History: React.FC = () => {
  const [assessment, setAssessment] = useState<AssessmentEntry | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Access user details from AuthContext
  const { user } = useAuth();

  useEffect(() => {
    const fetchLatestHistory = async () => {
      // Safety check for user session
      if (!user?.id) {
        setIsLoading(false);
        return;
      }

      try {
        /**
         * STEP 1: Get the latest result metadata to find the specific ID.
         * Call: GET /api/assessments/latest?userId={user.id}
         */
        const latestInfo = await api.getLatestResult(user.id);
        
        if (latestInfo && latestInfo.id) {
          /**
           * STEP 2: Use the extracted ID to fetch the detailed assessment.
           * Call: GET /api/assessments/{id}
           */
          const detailedResult = await api.getResults(latestInfo.id.toString());
          
          // Combine or set the assessment data
          // If getResults returns only the AnalysisResult, we wrap it with metadata from latestInfo
          setAssessment({
            ...latestInfo,
            analysisResult: detailedResult
          });
        }
      } catch (err) {
        console.error("Error fetching assessment history sequence:", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLatestHistory();
  }, [user]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-12 h-12 border-4 border-slate-200 border-t-slate-900 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Derived values for the UI display
  const latestResult = assessment?.analysisResult;
  const topMatch = latestResult?.recommendations?.[0];
  const weapon = latestResult?.unfairAdvantage?.title;

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
      <div className="max-w-2xl mx-auto">
        
        {/* User Profile Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="inline-block px-3 py-1 mb-4 text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase bg-white border border-slate-200">
            Active Profile
          </div>
          <h1 className="text-4xl font-black text-slate-900 font-sans tracking-tighter uppercase mb-2">
            Welcome, {user?.firstName || 'Operative'}
          </h1>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
            {user?.email}
          </p>
        </motion.div>

        {/* Latest Result Section */}
        <div className="space-y-8">
          <section>
            <h3 className="text-xs font-bold text-slate-400 font-mono uppercase tracking-[0.2em] mb-4 text-center">
              Latest Career Blueprint
            </h3>
            
            {assessment && latestResult && topMatch ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Link to={`/results/${assessment.id}`} className="block group">
                  <div className="bg-white p-8 border border-slate-200 shadow-xl hover:border-slate-900 transition-all relative overflow-hidden">
                    <div className="absolute top-0 right-0 px-3 py-1 bg-slate-900 text-white text-[9px] font-mono font-bold uppercase">
                      Latest Entry
                    </div>
                    
                    <div className="flex flex-col items-center text-center">
                      <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest mb-4">
                        Generated on {new Date(assessment.createdAt).toLocaleDateString('en-PH', { month: 'long', day: 'numeric', year: 'numeric' })}
                      </span>
                      
                      <h2 className="text-3xl font-black text-slate-900 font-sans tracking-tight uppercase group-hover:text-slate-700 transition-colors mb-2">
                        {topMatch.title}
                      </h2>
                      
                      <div className="flex items-center gap-4 mb-6">
                        <span className="text-sm font-mono font-bold text-slate-900">
                          {topMatch.matchPercentage}% Compatibility
                        </span>
                        {weapon && (
                          <>
                            <span className="w-1.5 h-1.5 bg-slate-200 rounded-full"></span>
                            <span className="text-sm font-mono font-bold text-slate-500 italic">
                              "{weapon}"
                            </span>
                          </>
                        )}
                      </div>
                      
                      <div className="text-slate-900 text-xs font-bold font-mono group-hover:text-tech-accent flex items-center ml-auto uppercase tracking-wide transition-all">
                        View Full Analysis <i className="fa-solid fa-arrow-right ml-2"></i>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ) : (
              <div className="bg-white p-12 border border-dashed border-slate-300 text-center">
                <p className="text-slate-400 font-mono text-sm uppercase">No career blueprint generated yet.</p>
              </div>
            )}
          </section>

          {/* Action Call */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center pt-8 border-t border-slate-200"
          >
            <Link 
              to="/assessment" 
              className="w-full sm:w-auto bg-slate-900 text-white px-12 py-5 text-xs font-bold uppercase tracking-widest hover:bg-black transition-all text-center shadow-lg active:scale-95"
            >
              Start New Assessment
            </Link>
      
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default History;