import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
// Adjusted relative paths to ensure correct module resolution
import { authApi } from '../services/authApi';
import { useAuth } from '../context/AuthContext';

const Login: React.FC = () => {
  // Using 'email' to match the backend expectation and your required payload
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  // Destructure login from the AuthContext hook
  const { login } = useAuth(); 
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // 1. Call the authentication API
      // Mapping the state values correctly to the login function
      const response = await authApi.login({ 
        email: formData.email, 
        password: formData.password 
      });
      
      // 2. Use the context login function
      // This saves the user to state and handles storage internally
      login(response); 
      
      // 3. Navigate to the core application route
      navigate('/assessment');
    } catch (err: any) {
      console.error('Login error:', err);
      // Display specific error message from backend if available
      if (err.response && err.response.data && err.response.data.message) {
        setError(err.response.data.message);
      } else {
        setError('Invalid email or password');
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
            Login
          </div>
          <h2 className="text-3xl font-black text-slate-900 font-sans uppercase tracking-tighter">
            Login to TechPath
          </h2>
          <p className="mt-2 text-sm text-slate-600 font-medium">
            Enter your login credentials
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
          <form className="space-y-6" onSubmit={handleSubmit}>
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 text-red-600 text-xs font-mono font-bold uppercase">
                {error}
              </div>
            )}
            
            <div>
              <label className="block text-xs font-bold text-slate-900 font-mono uppercase tracking-widest mb-2">
                Email Address
              </label>
              <input 
                type="email" 
                required 
                placeholder="user@example.com"
                className="appearance-none block w-full px-4 py-3 border border-slate-200 bg-slate-50 text-slate-900 text-sm font-mono focus:outline-none focus:ring-2 focus:ring-slate-900 focus:bg-white transition-all" 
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
              className={`w-full py-4 text-xs font-bold tracking-widest uppercase transition-all shadow-md ${
                isLoading 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-slate-900 text-white hover:bg-black active:scale-[0.98] hover:shadow-lg'
              }`}
            >
              {isLoading ? 'AUTHENTICATING...' : 'SIGN IN'}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-xs font-mono text-slate-500 uppercase">
              No account?{' '}
              <Link to="/register" className="text-slate-900 font-bold hover:underline underline-offset-4">
                Register Now
              </Link>
            </p>
          </div>
        </div>
        
 
      </motion.div>
    </div>
  );
};

export default Login;