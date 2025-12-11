
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QUESTIONS, REALISTIC_REASONS, YEAR_LEVELS } from '../data/questions';
import type { Answer, UserProfile } from '../types';

const Assessment: React.FC = () => {
  const [step, setStep] = useState<'profile' | 'questions'>('profile');
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    yearLevel: '',
    motivation: ''
  });

  const [motivationDropdown, setMotivationDropdown] = useState('');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Answer[]>([]);
  // Animation key to force re-render for fade effect
  const [animKey, setAnimKey] = useState(0); 
  const navigate = useNavigate();

  const currentQuestion = QUESTIONS[currentQuestionIndex];
  
  const progress = ((currentQuestionIndex + 1) / QUESTIONS.length) * 100;
  const currentAnswer = answers.find(a => a.questionId === currentQuestion.id);
  const selectedOptionValue = currentAnswer?.selectedOptionValue;

  const handleProfileSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (profile.name && profile.yearLevel && profile.motivation) {
      setStep('questions');
      window.scrollTo(0, 0);
    }
  };

  const handleOptionSelect = (optionId: string, optionText: string, optionValue: string) => {
    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      questionText: currentQuestion.text,
      selectedOptionText: optionText,
      selectedOptionValue: optionValue
    };

    setAnswers(prevAnswers => {
      const existingIndex = prevAnswers.findIndex(a => a.questionId === currentQuestion.id);
      if (existingIndex >= 0) {
        const updated = [...prevAnswers];
        updated[existingIndex] = newAnswer;
        return updated;
      } else {
        return [...prevAnswers, newAnswer];
      }
    });
  };

  const handleNext = () => {
    if (currentQuestionIndex < QUESTIONS.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
      setAnimKey(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/results', { state: { answers: answers, profile: profile } });
    }
  };

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
      setAnimKey(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setStep('profile');
    }
  };

  if (step === 'profile') {
    return (
      <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-grid-pattern">
        <div className="sm:mx-auto sm:w-full sm:max-w-md animate-fade-in-up">
           <div className="text-center">
             <span className="text-tech-primary font-mono text-xs tracking-[0.2em] uppercase mb-3 block font-bold">System Initialization</span>
             <h2 className="text-3xl font-extrabold text-slate-900 font-mono tracking-tight">
              Create Student Profile
            </h2>
            <p className="mt-2 text-sm text-slate-500">
              Input variables to configure your career analysis.
            </p>
           </div>
        </div>

        <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
          <div className="bg-white py-8 px-4 shadow-xl rounded-xl sm:px-10 relative overflow-hidden border border-slate-200">
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-tech-primary via-tech-secondary to-tech-primary"></div>
            
            <form className="space-y-6" onSubmit={handleProfileSubmit}>
              <div>
                <label htmlFor="name" className="block text-xs font-bold text-slate-500 font-mono uppercase tracking-wider mb-2">
                  Full_Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  value={profile.name}
                  onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                  className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-tech-primary focus:border-transparent bg-slate-50 text-slate-900 sm:text-sm font-mono transition-all"
                  placeholder="e.g. Juan Dela Cruz"
                />
              </div>

              <div>
                <label htmlFor="yearLevel" className="block text-xs font-bold text-slate-500 font-mono uppercase tracking-wider mb-2">
                   Current_Level
                </label>
                <div className="relative">
                  <select
                    id="yearLevel"
                    name="yearLevel"
                    required
                    value={profile.yearLevel}
                    onChange={(e) => setProfile({ ...profile, yearLevel: e.target.value })}
                    className="block w-full px-4 py-3 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-tech-primary focus:border-transparent sm:text-sm bg-slate-50 text-slate-900 font-mono appearance-none transition-all"
                  >
                    <option value="" className="text-slate-400">Select status...</option>
                    {YEAR_LEVELS.map((year) => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <i className="fa-solid fa-chevron-down text-sm"></i>
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="motivation" className="block text-xs font-bold text-slate-500 font-mono uppercase tracking-wider mb-2">
                   Motivation_Source
                </label>
                <div className="relative">
                  <select
                    id="motivation"
                    name="motivation"
                    required
                    value={motivationDropdown}
                    onChange={(e) => {
                        const val = e.target.value;
                        setMotivationDropdown(val);
                        if (val === 'Others') {
                            setProfile({ ...profile, motivation: '' });
                        } else {
                            setProfile({ ...profile, motivation: val });
                        }
                    }}
                    className="block w-full px-4 py-3 border border-slate-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-tech-primary focus:border-transparent sm:text-sm bg-slate-50 text-slate-900 font-mono appearance-none transition-all"
                  >
                    <option value="" className="text-slate-400">Why IT? (Be Honest)</option>
                    {REALISTIC_REASONS.map((reason, idx) => (
                      <option key={idx} value={reason}>{reason}</option>
                    ))}
                  </select>
                   <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
                    <i className="fa-solid fa-chevron-down text-sm"></i>
                  </div>
                </div>

                {motivationDropdown === 'Others' && (
                  <div className="mt-3 animate-fade-in-up">
                    <label htmlFor="customMotivation" className="block text-xs font-bold text-tech-primary mb-1 font-mono">
                      // Specify Reason:
                    </label>
                    <input
                      id="customMotivation"
                      type="text"
                      required
                      value={profile.motivation}
                      onChange={(e) => setProfile({ ...profile, motivation: e.target.value })}
                      className="appearance-none block w-full px-4 py-3 border border-slate-300 rounded-lg shadow-sm placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-tech-primary bg-slate-50 text-slate-900 sm:text-sm font-mono"
                      placeholder="..."
                    />
                  </div>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full flex justify-center py-4 px-4 border border-transparent rounded-lg shadow-lg text-sm font-bold font-mono text-white bg-slate-900 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900 transition-all hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  INITIALIZE_ASSESSMENT
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col py-12 sm:px-6 lg:px-8 bg-grid-pattern">
      
      <div className="sm:mx-auto sm:w-full sm:max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 px-2">
           <div>
             <h2 className="text-2xl font-bold text-slate-900 font-mono tracking-tight">System Analysis</h2>
             <span className="text-sm text-slate-500 font-mono">Packet {currentQuestionIndex + 1} of {QUESTIONS.length}</span>
           </div>
           <div className="text-right">
              <span className="text-xs font-mono text-tech-primary uppercase tracking-widest font-bold bg-white px-3 py-1 rounded border border-slate-200 shadow-sm">
                Processing...
              </span>
           </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-200 rounded-full h-1.5 mb-8 overflow-hidden">
          <div 
            className="bg-tech-primary h-full rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Question Card */}
        <div key={animKey} className="bg-white py-8 px-6 shadow-xl rounded-2xl sm:px-10 animate-fade-in-up border border-slate-200">
          <div className="mb-8">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs font-bold bg-slate-100 text-slate-600 uppercase tracking-wide font-mono border border-slate-200 mb-4">
              {currentQuestion.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 font-mono leading-tight">
              {currentQuestion.text}
            </h3>
          </div>

          <div className="space-y-3">
            {currentQuestion.options.map((option) => {
              const isSelected = selectedOptionValue === option.value;
              return (
                <button
                  key={option.id}
                  onClick={() => handleOptionSelect(option.id, option.text, option.value)}
                  className={`w-full text-left p-5 border rounded-xl transition-all duration-200 group relative shadow-sm
                    ${isSelected 
                      ? 'border-tech-primary bg-blue-50 ring-1 ring-tech-primary transform scale-[1.01]' 
                      : 'border-slate-200 bg-white hover:border-slate-400 hover:bg-slate-50'
                    }`}
                >
                  <div className="flex items-start">
                    <div className={`flex-shrink-0 h-5 w-5 rounded-full border flex items-center justify-center mt-1 mr-4 transition-all
                        ${isSelected ? 'border-tech-primary bg-tech-primary' : 'border-slate-300 bg-transparent group-hover:border-slate-400'}
                    `}>
                      {isSelected && <div className="h-2 w-2 rounded-full bg-white" />}
                    </div>
                    <span className={`text-base font-medium font-sans leading-relaxed ${isSelected ? 'text-slate-900 font-bold' : 'text-slate-600 group-hover:text-slate-900'}`}>
                      {option.text}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Navigation Buttons */}
          <div className="mt-10 pt-6 border-t border-slate-100 flex justify-between items-center">
            <button
              onClick={handlePrevious}
              className="px-6 py-2.5 rounded-lg text-slate-500 font-mono text-sm hover:text-slate-900 hover:bg-slate-100 transition-colors"
            >
              Back
            </button>
            
            <button
              onClick={handleNext}
              disabled={!selectedOptionValue}
              className={`px-8 py-3 rounded-lg text-sm font-bold font-mono transition-all uppercase tracking-wider
                ${selectedOptionValue 
                  ? 'bg-slate-900 text-white hover:bg-slate-800 shadow-lg hover:-translate-y-0.5' 
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed border border-slate-200'
                }`}
            >
              {currentQuestionIndex === QUESTIONS.length - 1 ? 'Finish Analysis' : 'Next Step'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Assessment;
