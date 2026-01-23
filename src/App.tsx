
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Careers from './pages/Careers';
import CareerDetail from './pages/CareerDetail.tsx';
import Resources from './pages/Resources';
import Assessment from './pages/Assessment';
import Results from './pages/Results';

const App: React.FC = () => {
  return (
    <Router>
      <div className="flex flex-col min-h-screen font-sans bg-tech-bg text-slate-900">
        <Navbar />
        <main className="flex-grow bg-grid-pattern">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/careers" element={<Careers />} />
            <Route path="/careers/:careerId" element={<CareerDetail />} />
            <Route path="/assessment" element={<Assessment />} />
            <Route path="/results/:id" element={<Results />} />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;
