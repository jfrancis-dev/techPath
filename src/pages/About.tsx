
import React from 'react';
import { motion } from 'framer-motion';

const About: React.FC = () => {
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-tech-bg min-h-screen bg-grid-pattern overflow-hidden">
      
      {/* Header - Dark Mode */}
      <div className="bg-tech-primary py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 mb-12 shadow-lg relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none"></div>
        <div className="relative max-w-7xl mx-auto text-center z-10">
            <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
            >
            <div className="inline-block px-3 py-1 mb-6 text-xs font-mono font-bold tracking-wider text-tech-accent uppercase bg-slate-800 border border-slate-700 rounded-full">
                About The Project
            </div>
            <h1 className="text-4xl font-black text-white sm:text-6xl font-sans uppercase tracking-tighter mb-6">
                Our Mission
            </h1>
            <p className="text-lg text-slate-300 max-w-3xl mx-auto font-mono text-sm leading-relaxed">
                TechPath was built to solve a specific problem: Filipino IT students graduating without a clear direction.
            </p>
            </motion.div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        
        {/* The Assessment Protocol */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 bg-white border border-slate-200 p-8 md:p-12 shadow-xl relative overflow-hidden"
        >
           <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-bl-full -mr-16 -mt-16 z-0"></div>
           <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                 <h2 className="text-sm font-bold text-tech-accent uppercase tracking-widest font-mono mb-2">// The Approach</h2>
                 <h3 className="text-3xl md:text-4xl font-black text-slate-900 font-sans tracking-tight mb-6">WHY THIS MATTERS</h3>
                 <p className="text-slate-600 mb-6 leading-relaxed font-sans">
                   Most career quizzes ask vague questions like "Do you like computers?" and give generic answers. That doesn't work in the complex IT industry.
                 </p>
                 <p className="text-slate-600 mb-6 leading-relaxed font-sans">
                   We use the <strong>RIASEC Model</strong> combined with <strong>Big Five Personality</strong> traits and specific <strong>Self-Efficacy</strong> scores. We don't just check what you like; we analyze your "Grit" (persistence), your work values (money vs. passion), and your natural problem-solving style.
                 </p>
                 <div className="flex items-center space-x-4">
                    <div className="px-3 py-2 bg-slate-100 text-slate-700 font-mono text-xs font-bold uppercase border border-slate-200">Data-Driven</div>
                    <div className="px-3 py-2 bg-slate-100 text-slate-700 font-mono text-xs font-bold uppercase border border-slate-200">Psychometric</div>
                    <div className="px-3 py-2 bg-slate-100 text-slate-700 font-mono text-xs font-bold uppercase border border-slate-200">Localized</div>
                 </div>
              </div>
              <div className="bg-slate-900 p-8 text-white relative shadow-2xl border border-slate-700">
                 <div className="absolute top-4 left-4 w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
                 <h4 className="font-mono font-bold text-lg mb-4 border-b border-slate-700 pb-2 uppercase">What You Get</h4>
                 <ul className="space-y-4 font-mono text-sm text-slate-300">
                    <li className="flex items-start">
                  <i className="fa-solid fa-chevron-right text-[12px] mr-1.5 text-green-400 pt-1"></i>
                       <span><strong className="text-white">Clarity:</strong> We filter 9 complex career paths down to your top 3 matches.</span>
                    </li>
                    <li className="flex items-start">
                       <i className="fa-solid fa-chevron-right text-[12px] mr-2 text-green-400 pt-1"></i>
                       <span><strong className="text-white">Roadblock Detection:</strong> We identify if you have "Imposter Syndrome" or "Skill Gaps" before you even start.</span>
                    </li>
                    <li className="flex items-start">
                       <i className="fa-solid fa-chevron-right text-[12px] mr-2 text-green-400 pt-1"></i>
                       <span><strong className="text-white">Real Data:</strong> Actual salary ranges (Metro vs. Provincial) and specific skills to learn next.</span>
                    </li>
                 </ul>
              </div>
           </div>
        </motion.div>

        {/* Content Grid */}
        <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start"
        >
          
          {/* Left Column: Story & Vision */}
          <div className="space-y-10">
            <motion.div variants={item} className="tech-card p-8 bg-white">
               <div className="flex items-center mb-6 pb-4 border-b border-slate-100">
                  <span className="w-3 h-3 bg-red-500 mr-3"></span>
                  <h2 className="text-xl font-bold text-slate-900 font-mono uppercase tracking-tight">
                      The Problem
                  </h2>
               </div>
               <div className="prose prose-slate text-slate-600 font-sans text-sm leading-relaxed">
                  <p className="mb-4">
                    Choosing a career in tech is overwhelming. Students are bombarded by too many paths, fluctuating trends, and a lack of localized data.
                  </p>
                  <p>
                    Many graduates enter the workforce with <span className="font-mono bg-slate-100 px-1 text-slate-900 font-bold">confusion</span>: unsure of their specialization or skills. TechPath was created to fix this gap.
                  </p>
               </div>
            </motion.div>

            <motion.div variants={item} className="p-8 border-l-4 border-tech-accent bg-slate-50 shadow-xl">
               <h2 className="text-sm font-bold text-tech-accent mb-4 font-mono uppercase tracking-widest">
                  Our Vision
               </h2>
               <p className="text-slate-900 font-bold text-xl italic font-sans leading-tight">
                 "A future where Filipino IT graduates no longer enter the tech industry confused or unsure, but confident, skilled, and ready to work."
               </p>
            </motion.div>
             
             <motion.div variants={item}>
                <h2 className="text-xl font-bold text-slate-900 mb-6 font-mono flex items-center uppercase tracking-tight">
                       <i className="fa-solid fa-chevron-right text-[10px] mr-2 text-tech-secondary"></i>
                    Core Values
                </h2>
                <div className="grid grid-cols-2 gap-4">
                   {['Honesty', 'Clarity', 'Data-Driven', 'Accessibility'].map((val) => (
                      <div key={val} className="tech-card p-4 text-center bg-white hover:bg-slate-900 hover:text-white transition-colors group">
                         <span className="font-mono font-bold text-sm uppercase tracking-wider">{val}</span>
                      </div>
                   ))}
                </div>
                <p className="text-slate-500 mt-6 text-xs font-mono">
                   // Empowering every student regardless of background.
                </p>
             </motion.div>
          </div>

          {/* Right Column: Purpose & Features */}
          <div className="space-y-10">
             
             <motion.div variants={item} className="tech-card p-8 bg-white relative overflow-hidden">
                <div className="absolute top-4 right-4 text-slate-100 text-8xl font-black font-mono select-none -mt-4 -mr-4 pointer-events-none">01</div>
                <h2 className="text-xl font-bold text-slate-900 mb-6 font-mono uppercase tracking-tight relative z-10">
                   Our Purpose
                </h2>
                <p className="text-slate-700 mb-6 font-medium text-sm relative z-10">To help you enter the tech industry with clarity, confidence, and direction.</p>
                <div className="bg-slate-50 p-6 border border-slate-100 relative z-10">
                    <p className="text-slate-500 text-xs mb-4 font-mono uppercase tracking-wide font-bold">We make sure you know:</p>
                    <ul className="space-y-3">
                    {[
                        "Career options in the PH ecosystem",
                        "Required Skills for each role",
                        "Difficulty Levels & Expectations",
                        "Salary Ranges (Metro vs Prov)",
                        "Role Compatibility"
                    ].map((item, i) => (
                        <li key={i} className="flex items-start text-slate-700 text-sm font-mono">
                            <span className="text-tech-accent mr-3 font-bold">::</span>
                            {item}
                        </li>
                    ))}
                    </ul>
                </div>
             </motion.div>

             <motion.div variants={item}>
                <h2 className="text-xl font-bold text-slate-900 mb-6 font-mono flex items-center uppercase tracking-tight">
                     <i className="fa-solid fa-chevron-right text-[10px] mr-2 text-green-500"></i>
                   What We Offer
                </h2>
                <div className="space-y-4">
                   {[
                      { title: "Smart Assessment", desc: "Algorithmic profile analysis using psychological models." },
                      { title: "Career Guides", desc: "Detailed breakdowns for 9 core IT paths." },
                      { title: "Salary Data", desc: "Localized compensation ranges for Metro Manila & Provinces." },
                      { title: "Skill Maps", desc: "Required tech stack mapping for every role." }
                   ].map((feat, i) => (
                      <div key={i} className="flex group">
                         <div className="flex-shrink-0 h-10 w-10 bg-white border border-slate-900 text-slate-900 flex items-center justify-center font-bold font-mono text-sm group-hover:bg-slate-900 group-hover:text-white transition-colors">
                            0{i+1}
                         </div>
                         <div className="ml-4 pt-1">
                            <h3 className="text-sm font-bold text-slate-900 font-mono uppercase">{feat.title}</h3>
                            <p className="text-slate-500 text-xs font-mono mt-1">{feat.desc}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </motion.div>

          </div>
          
        </motion.div>
<motion.div
  variants={item}
  className="tech-card p-8 bg-white shadow-xl border border-slate-200 relative overflow-hidden mt-16"
  initial={{ opacity: 0, y: 20 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
>
  <div className="flex items-center mb-6">
    <span className="w-3 h-3 bg-tech-accent mr-3 rounded-full"></span>
    <h2 className="text-xl font-bold text-slate-900 font-mono uppercase tracking-tight">
      Contact Us
    </h2>
  </div>

  <p className="text-slate-600 mb-6 font-sans text-sm leading-relaxed">
    Have questions, suggestions, or want to collaborate? Reach out to us via email or connect on social media.
  </p>

  <div className="space-y-4">
    <div className="flex items-center">
      <i className="fa-solid fa-envelope text-tech-accent w-6"></i>
      <a
        href="mailto:johnfrancis.l.dev@gmail.com"
        className="ml-3 text-slate-700 font-mono font-bold text-sm hover:text-tech-accent transition-colors"
      >
        johnfrancis.l.dev@gmail.com
      </a>
    </div>
   
    <div className="flex items-center">
      <i className="fa-brands fa-github text-tech-accent w-6"></i>
      <a
        href="https://github.com/BrokeIslander"
        target="_blank"
        rel="noopener noreferrer"
        className="ml-3 text-slate-700 font-mono font-bold text-sm hover:text-tech-accent transition-colors"
      >
        github.com/BrokeIslander
      </a>
    </div>
  </div>
</motion.div>

      </div>
    </div>
  );
};

export default About;
