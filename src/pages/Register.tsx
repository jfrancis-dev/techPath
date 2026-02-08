import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

/**
 * FIXED IMPORTS: 
 * Adjusting relative paths to ensure correct resolution within the 
 * project structure for auth services and the authentication context.
 */
import { authApi } from '../services/authApi';
import { useAuth } from '../context/AuthContext';

const Register: React.FC = () => {
  // State updated to match the required backend payload structure: { email, password, firstName, lastName }
  const [formData, setFormData] = useState({ 
    firstName: '',
    lastName: '',
    email: '', 
    password: '' 
  });
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Accessing the login function from AuthContext to handle session state
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Sends payload: { email, password, firstName, lastName }
      const response = await authApi.register(formData);
      
      // Save session data (token, user info) and redirect
      login(response);
      navigate('/assessment');
    } catch (err: any) {
      console.error('Registration error:', err);
      
      /**
       * UPDATED ERROR HANDLING:
       * Matches the GlobalExceptionHandler response structure: { "error": "message" }.
       * We check if err.response.data.error exists.
       */
      if (err.response && err.response.data) {
        // Your Spring Boot GlobalExceptionHandler returns a Map with key "error"
        const errorMessage = err.response.data.error || err.response.data.message;
        
        setError(errorMessage || 'An error occurred during registration.');
      } else {
        setError('Connection error. Please check if the backend is running.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center py-12 sm:px-6 lg:px-8 bg-slate-50">
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        className="sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="text-center">
          <div className="inline-block px-3 py-1 mb-4 text-[10px] font-mono font-bold tracking-widest text-slate-500 uppercase bg-white border border-slate-200">
            Register
          </div>
          <h2 className="text-3xl font-black text-slate-900 font-sans uppercase tracking-tighter">
            Join TechPath
          </h2>
          <p className="mt-2 text-sm text-slate-600 font-medium">
            Begin your personalized career journey
          </p>
        </div>
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ delay: 0.1 }} 
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="bg-white p-8 border border-slate-200 shadow-2xl rounded-sm">
          <form className="space-y-4" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs font-mono font-bold uppercase animate-pulse">
                {error}
              </div>
            )}
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-900 font-mono uppercase tracking-widest mb-2">
                  First Name
                </label>
                <input 
                  type="text" 
                  required 
                  placeholder="Jane"
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 bg-slate-50 text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-900 font-mono uppercase tracking-widest mb-2">
                  Last Name
                </label>
                <input 
                  type="text" 
                  required 
                  placeholder="Doe"
                  className="appearance-none block w-full px-4 py-3 border border-slate-200 bg-slate-50 text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-900 font-mono uppercase tracking-widest mb-2">
                Email Address
              </label>
              <input 
                type="email" 
                required 
                placeholder="jane@example.com"
                className={`appearance-none block w-full px-4 py-3 border ${error.toLowerCase().includes('email') ? 'border-red-500' : 'border-slate-200'} bg-slate-50 text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all`} 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-900 font-mono uppercase tracking-widest mb-2">
                Password
              </label>
              <input 
                type="password" 
                required 
                placeholder="••••••••"
                className="appearance-none block w-full px-4 py-3 border border-slate-200 bg-slate-50 text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all" 
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
              />
            </div>

            <button 
              type="submit" 
              disabled={isLoading}
              className={`w-full py-4 mt-2 text-xs font-bold tracking-widest uppercase transition-all shadow-md ${
                isLoading 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-slate-900 text-white hover:bg-black active:scale-[0.98] hover:shadow-lg'
              }`}
            >
              {isLoading ? 'INITIALIZING...' : 'CREATE ACCOUNT'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs font-mono text-slate-500 uppercase">
              Already have an account?{' '}
              <Link to="/login" className="text-slate-900 font-bold hover:underline underline-offset-4">
                Login
              </Link>
            </p>
          </div>
        </div>
        

      </motion.div>
    </div>
  );
};

export default Register;