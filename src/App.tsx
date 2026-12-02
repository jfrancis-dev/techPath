import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Careers from './pages/Careers';
import CareerDetail from './pages/CareerDetail';
import Resources from './pages/Resources';
import Login from './pages/Login';
import Register from './pages/Register';

// Private Pages
import Assessment from './pages/Assessment';
import History from './pages/History';

// Auth Context - Standardizing path to resolve errors
import { AuthProvider, useAuth } from './context/AuthContext';

const Results = React.lazy(() => import('./pages/Results'));

/**
 * ProtectedRoute Component
 * Prevents unauthorized access to private routes by checking the AuthContext.
 */
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user, isAuthenticated, isLoading } = useAuth();
  
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 font-mono text-xs uppercase tracking-widest text-slate-400">
        Initializing Security Protocols...
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

/**
 * AppRoutes Component
 * Contains the main layout and route definitions. 
 * Must be rendered inside AuthProvider to access context.
 */
const AppRoutes = () => {
  return (
    <div className="flex flex-col min-h-screen font-sans bg-tech-bg text-slate-900">
      <Navbar />
      <main className="flex-grow bg-grid-pattern">
        <Routes>
          {/* Publicly available routes */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/careers/:careerId" element={<CareerDetail />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected routes requiring a valid JWT session */}
          <Route 
            path="/assessment" 
            element={
              <ProtectedRoute>
                <Assessment />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/results/:id" 
            element={
              <ProtectedRoute>
                <React.Suspense fallback={<p role="status" className="py-16 text-center">Loading report...</p>}>
                  <Results />
                </React.Suspense>
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/history" 
            element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            } 
          />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

/**
 * Root App Component
 * Provides the Authentication Context and Router to the entire application.
 */
const App: React.FC = () => {
  return (
    <AuthProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AuthProvider>
  );
};

export default App;