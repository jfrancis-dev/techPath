
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="bg-tech-bg min-h-screen relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none"></div>

      <div className="relative max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block px-3 py-1 mb-4 text-xs font-mono font-bold tracking-wider text-tech-secondary uppercase bg-white rounded-full border border-tech-secondary/30 shadow-sm">
            About_Us
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 sm:text-5xl font-mono">
            Who We Are
          </h1>
          <p className="mt-4 text-xl text-slate-600 max-w-3xl mx-auto font-light leading-relaxed">
            TechPath is a career guidance platform built for Filipino IT students and fresh graduates.
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Story & Vision */}
          <div className="space-y-10">
            <div>
               <h2 className="text-2xl font-bold text-slate-900 mb-4 font-mono flex items-center">
                  <span className="w-2 h-8 bg-tech-primary mr-3 rounded-full"></span>
                  The Problem
               </h2>
               <div className="prose prose-slate text-slate-600">
                  <p>
                    We understand that choosing a career in tech can be overwhelming—there are too many paths, too many tools to learn, and not enough clear guidance for beginners.
                  </p>
                  <p className="mt-4">
                    Many students enter college with limited understanding of what the IT field really looks like. Others graduate unsure of which specialization fits them, or which jobs match their strengths. <span className="text-tech-primary font-bold">TechPath was created to solve this problem.</span>
                  </p>
               </div>
            </div>

            <div className="bg-white p-8 rounded-xl border border-slate-200 shadow-lg">
               <h2 className="text-2xl font-bold text-slate-900 mb-4 font-mono text-center">Our Vision</h2>
               <p className="text-center text-slate-600 italic text-lg leading-relaxed">
                 "A future where Filipino IT graduates no longer enter the tech industry confused or unsure, but confident, skilled, and ready."
               </p>
            </div>
             
             <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-4 font-mono flex items-center">
                    <span className="w-2 h-8 bg-tech-secondary mr-3 rounded-full"></span>
                    Our Commitment
                </h2>
                <p className="text-slate-600 mb-6">TechPath is more than a website—it’s a guide. We aim to make career exploration:</p>
                <div className="grid grid-cols-2 gap-4">
                   {['Simple', 'Honest', 'Practical', 'Relevant'].map((val) => (
                      <div key={val} className="bg-slate-50 p-3 rounded text-center border border-slate-200 text-tech-secondary font-mono font-bold">
                         {val}
                      </div>
                   ))}
                </div>
                <p className="text-slate-500 mt-6 text-sm">
                   We want to empower every student—regardless of background, school, or financial capability—to find a meaningful IT career they can grow in.
                </p>
             </div>
          </div>

          {/* Right Column: Purpose & Features */}
          <div className="space-y-10">
             
             <div className="bg-white p-8 rounded-2xl border border-slate-200 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 font-mono">Our Purpose</h2>
                <p className="text-slate-700 mb-6 font-medium">To help you enter the tech industry with clarity, confidence, and direction.</p>
                <p className="text-slate-500 text-sm mb-4">We believe every student deserves to know:</p>
                <ul className="space-y-3">
                   {[
                      "What career options exist in the IT industry",
                      "What skills they need to succeed",
                      "How difficult each path is",
                      "How much they can expect to earn",
                      "Which roles fit their personality & strengths"
                   ].map((item, i) => (
                      <li key={i} className="flex items-start text-slate-600">
                         <i className="fa-solid fa-check text-tech-primary mr-3 mt-1 text-sm"></i>
                         {item}
                      </li>
                   ))}
                </ul>
                <div className="mt-6 pt-6 border-t border-slate-100">
                   <p className="text-tech-primary font-mono text-sm font-bold">Result: Informed decisions, not guesses.</p>
                </div>
             </div>

             <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-6 font-mono flex items-center">
                   <span className="w-2 h-8 bg-green-500 mr-3 rounded-full"></span>
                   What We Provide
                </h2>
                <div className="space-y-4">
                   {[
                      { title: "Personalized Assessment", desc: "Identify careers that match your strengths." },
                      { title: "Career Breakdowns", desc: "Detailed guides for 9 core IT career paths." },
                      { title: "Localized Salary Data", desc: "Ranges based on Provincial vs Metro Manila rates." },
                      { title: "Realistic Insights", desc: "Skill requirements, difficulty levels, and growth paths." }
                   ].map((feat, i) => (
                      <div key={i} className="flex">
                         <div className="flex-shrink-0 h-10 w-10 rounded-lg bg-white flex items-center justify-center border border-slate-200 text-green-600 font-bold font-mono shadow-sm">
                            {i+1}
                         </div>
                         <div className="ml-4">
                            <h3 className="text-lg font-bold text-slate-900 font-mono">{feat.title}</h3>
                            <p className="text-slate-500 text-sm">{feat.desc}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default About;
