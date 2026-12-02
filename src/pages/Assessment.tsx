import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUESTIONS, YEAR_LEVELS } from '../data/questions';
import type { Answer } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

const Assessment: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  // ------------------ State ------------------
  const [step, setStep] = useState<'profile' | 'questions' | 'submitting'>('profile');
  const [yearLevel, setYearLevel] = useState('');
  const [adultConfirmed, setAdultConfirmed] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const submitting = useRef(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  const currentAnswer = answers.find(a => a.questionId === currentQuestion?.id);
  const selectedOptionId = currentAnswer?.optionId;
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;
  
  // ------------------ Handlers ------------------
  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (yearLevel && adultConfirmed) {
      setStep('questions');
      window.scrollTo(0, 0);
    }
  };

  const handleOptionSelect = useCallback((optionId: string) => {
    if (!currentQuestion) return;
    const answer = { questionId: currentQuestion.id, optionId };
    setAnswers(previous => [
      ...previous.filter(item => item.questionId !== answer.questionId),
      answer,
    ]);
  }, [currentQuestion]);

  const handleFinish = useCallback(async () => {
    if (submitting.current) return;
    submitting.current = true;
    setSubmitError('');
    setStep('submitting');

    try {
      const { sessionId } = await api.submitAssessment({ yearLevel, adultConfirmed, answers });
      navigate('/results/' + sessionId);
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Could not submit your assessment. Please try again.');
      setStep('questions');
    } finally {
      submitting.current = false;
    }
  }, [yearLevel, adultConfirmed, answers, navigate]);

  const handleNext = useCallback(() => {
    if (!selectedOptionId) return;

    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(previous => previous + 1);
    } else {
      void handleFinish();
    }
  }, [currentQuestionIndex, selectedOptionId, handleFinish]);

  const handlePrevious = useCallback(() => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    } else {
      setStep('profile');
    }
  }, [currentQuestionIndex]);

  // ------------------ Keyboard Navigation ------------------
  useEffect(() => {
    if (step !== 'questions' || !currentQuestion) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.repeat) return;
      const num = Number.parseInt(e.key, 10);
      if (!isNaN(num) && num >= 1 && num <= currentQuestion.options.length) {
        const option = currentQuestion.options[num - 1];
        handleOptionSelect(option.id);
      }

      if ((e.key === 'Enter' && !(e.target instanceof HTMLButtonElement)) || e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrevious();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [step, currentQuestion, handleOptionSelect, handleNext, handlePrevious]);

  // ------------------ Render ------------------
  if (step === 'submitting') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center px-4 bg-tech-bg bg-grid-pattern">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center">
          <div className="w-16 h-16 border-4 border-slate-200 border-t-tech-accent rounded-full animate-spin mb-8 mx-auto"></div>
          <h2 className="text-xl font-bold text-slate-900 font-mono uppercase tracking-widest mb-2">
            Finalizing Report
          </h2>
          <p className="text-slate-500 font-mono text-xs uppercase tracking-widest">
            ANALYZING RESPONSES VIA BACKEND AI...
          </p>
        </motion.div>
      </div>
    );
  }

  if (step === 'profile') {
    return (
      <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-grid-pattern">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="sm:mx-auto sm:w-full sm:max-w-md">
          <div className="text-center">
            <div className="inline-block px-3 py-1 mb-4 text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase bg-slate-100 border border-slate-200">
              Nice to meet you
            </div>
            <h2 className="text-3xl font-extrabold text-slate-900 font-mono uppercase">Before we start...</h2>
            <p className="mt-2 text-sm text-slate-500 font-mono italic">
              Tell us a bit about where you are in your journey.
            </p>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
          <div className="bg-white py-8 px-8 shadow-xl border border-slate-200">
            <form className="space-y-6" onSubmit={handleProfileSubmit}>
              <div>
                <label className="block text-xs font-bold text-slate-900 font-mono uppercase tracking-widest mb-3">
                  What's your name?
                </label>
               <input
                  type="text"
                  required
                  value={user?.firstName ?? ''}
                  readOnly
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 bg-slate-50 text-slate-900 text-sm font-mono focus:outline-none focus:ring-1 focus:ring-tech-primary"
                  placeholder="Juan Dela Cruz"
                />

              </div>

              <div>
                <label className="block text-xs font-bold text-slate-900 font-mono uppercase tracking-widest mb-3">
                  Where are you now?
                </label>
                <select
                  required
                  value={yearLevel}
                  onChange={e => setYearLevel(e.target.value)}
                  className="block w-full px-4 py-3 border border-slate-300 text-sm bg-slate-50 text-slate-900 font-mono focus:outline-none"
                >
                  <option value="">Select your current status...</option>
                  {YEAR_LEVELS.map(y => (
                    <option key={y} value={y}>
                      {y}
                    </option>
                  ))}
                </select>
              </div>

              <label className="flex items-start gap-3 text-sm text-slate-700">
                <input type="checkbox" required checked={adultConfirmed}
                  onChange={e => setAdultConfirmed(e.target.checked)} className="mt-1" />
                <span>I am 18 or older and understand that my questionnaire selections may be sent to Google Gemini or Groq to generate my report.</span>
              </label>

              <button type="submit" className="w-full btn-tech-primary py-4 text-xs">
                Let's Go!
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    );
  }

  // ------------------ Questions ------------------
  return (
    <div className="min-h-screen flex flex-col py-8 sm:px-6 lg:px-8 bg-grid-pattern">
      <div className="sm:mx-auto sm:w-full sm:max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 px-2">
          <div>
            <h2 className="text-xl font-bold text-slate-900 font-mono uppercase tracking-tight">Your Discovery</h2>
            <span className="text-xs text-slate-500 font-mono">
              Step {currentQuestionIndex + 1} of {QUESTIONS.length}
            </span>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 h-1 mb-10 overflow-hidden">
          <motion.div className="bg-tech-primary h-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }}></motion.div>
        </div>

        {/* Question Card */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="bg-white py-10 px-6 shadow-xl border border-slate-200 relative"
            >
              <div className="mb-10 text-center sm:text-left">
                <span className="inline-block px-2 py-1 mb-4 text-[10px] font-bold bg-slate-100 text-slate-500 uppercase font-mono border border-slate-200">
                  Thinking About: {currentQuestion?.category.replace('_', ' ')}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-sans leading-tight">
                  {currentQuestion?.text}
                </h3>
              </div>

              <div className="space-y-3">
                  {submitError && (
                    <p role="alert" className="mb-4 text-sm text-red-700">{submitError}</p>
                  )}
                {currentQuestion?.options.map(option => {
                  const isSelected = selectedOptionId === option.id;
                  return (
                    <button
                      key={option.id}
                      onClick={() => handleOptionSelect(option.id)}
                      className={`w-full text-left p-4 sm:p-5 border transition-all duration-200 group relative outline-none ${
                        isSelected
                          ? 'border-slate-900 bg-slate-900 text-white shadow-lg'
                          : 'border-slate-200 bg-white hover:border-slate-400 text-slate-600'
                      }`}
                    >
                      <span
                        className={`text-sm font-mono font-bold uppercase tracking-wide ${
                          isSelected ? 'text-white' : 'text-slate-600 group-hover:text-slate-900'
                        }`}
                      >
                        {option.text}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Navigation */}
              <div className="mt-12 pt-8 border-t border-slate-100 flex justify-between items-center">
                <button
                  onClick={handlePrevious}
                  className="px-6 py-3 text-slate-400 font-mono text-xs uppercase hover:text-slate-900 transition-colors font-bold"
                >
                  Back
                </button>
                <button
                  onClick={handleNext}
                  disabled={!selectedOptionId}
                  className={`px-8 py-3 text-xs font-bold font-mono transition-all uppercase tracking-widest border ${
                    selectedOptionId
                      ? 'bg-tech-accent text-white border-tech-accent'
                      : 'bg-slate-50 text-slate-300 border-slate-200 cursor-not-allowed'
                  }`}
                >
                  {currentQuestionIndex === QUESTIONS.length - 1 ? 'Find My Path' : 'Continue'}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
