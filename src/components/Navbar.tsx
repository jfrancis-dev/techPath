import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
// Verified relative path to ensure context resolution
import { useAuth } from '../context/AuthContext';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, isAuthenticated, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const isActive = (path: string) => location.pathname === path;

  const handleLogout = () => {
    logout();
    navigate('/login');
    setIsOpen(false);
  };

  // Define base public nav items
  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Careers', path: '/careers' },
    { name: 'Resources', path: '/resources' },
    { name: 'About', path: '/about' },
  ];

  // Add History to nav if the user is authenticated
  if (isAuthenticated) {
    navItems.push({ name: 'History', path: '/history' });
  }

  return (
    <nav className="bg-white/90 backdrop-blur-sm border-b border-slate-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex">
            <Link to="/" className="flex-shrink-0 flex items-center group">
              {/* Logo: Tech Terminal Style */}
              <div className="bg-slate-900 text-white px-2 py-1 font-mono font-bold text-lg tracking-tighter mr-2">
                TP<span className="text-tech-accent">_</span>
              </div>
              <span className="text-xl font-bold text-slate-900 tracking-tight font-sans">
                TechPath
              </span>
            </Link>
          </div>
          
          <div className="hidden sm:ml-8 sm:flex sm:space-x-8">
            {navItems.map((item) => {
               const active = isActive(item.path);
               return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`${active ? 'text-tech-primary border-b-2 border-tech-accent' : 'text-slate-500 hover:text-tech-primary hover:border-b-2 hover:border-slate-300'} inline-flex items-center px-1 pt-1 text-sm font-mono font-bold uppercase tracking-wider transition-all duration-200 h-full`}
                >
                  {item.name}
                </Link>
               )
            })}
          </div>

          <div className="hidden sm:ml-6 sm:flex sm:items-center space-x-4">
            {isAuthenticated ? (
              <>
                <Link to="/assessment">
                  <button className="btn-tech-primary px-5 py-2 text-sm shadow-sm">
                    Take Assessment
                  </button>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-xs font-mono font-bold text-slate-500 uppercase hover:text-red-600 transition-colors"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login">
                <button className="btn-tech-outline bg-tech-secondary px-5 py-2 text-white">
                  Login
                </button>
              </Link>
            )}
          </div>

          <div className="-mr-2 flex items-center sm:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-none text-slate-500 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`${isOpen ? 'block' : 'hidden'} sm:hidden bg-white border-b border-slate-200 shadow-xl`}>
        <div className="pt-2 pb-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
              className={`${isActive(item.path) ? 'bg-slate-50 text-tech-primary border-tech-accent' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-transparent'} block pl-3 pr-4 py-3 border-l-4 text-sm font-bold font-mono uppercase`}
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 pb-4 px-3 border-t border-slate-100 mt-2 space-y-2">
             {isAuthenticated ? (
               <>
                <Link to="/assessment" onClick={() => setIsOpen(false)}>
                  <button className="w-full btn-tech-primary px-4 py-3 text-sm mb-2">
                    Take Assessment
                  </button>
                </Link>
                <button 
                  onClick={handleLogout}
                  className="w-full py-3 text-xs font-bold font-mono text-slate-500 uppercase border border-slate-200"
                >
                  Logout ({user?.firstName})
                </button>
               </>
             ) : (
               <Link to="/login" onClick={() => setIsOpen(false)}>
                <button className="w-full btn-tech-secondary px-4 py-3 text-sm border border-slate-200">
                  Login
                </button>
              </Link>
             )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;