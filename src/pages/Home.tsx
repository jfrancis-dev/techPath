
import { Link } from 'react-router-dom';
import MarketPulse from '../components/MarketPulse';
import hero from '../assets/hero.png';
import { motion } from 'framer-motion';

const features = [
  {
    title: 'AI_Assessment',
    id: '01',
    icon: 'fa-robot',
    description:
      'Algorithmic analysis of your personality and preferences to output the optimal career path.',
  },
  {
    title: 'Market_Data',
    id: '02',
    icon: 'fa-chart-line',
    description:
      'Real-time salary variables and difficulty constants tailored for the Philippine tech ecosystem.',
  },
  {
    title: 'Career_Docs',
    id: '03',
    icon: 'fa-file-lines',
    description:
      'Detailed documentation of the 9 core IT classes, methods, and properties.',
  },
];


const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.4
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } as const }
  };

function Home() {
  return (
    <div className="overflow-hidden bg-tech-bg">
      {/* Hero Section */}
      <div className="relative min-h-[90vh] flex items-center border-b border-slate-200">
        {/* Background Image */}
        <div
          className="absolute inset-0 pointer-events-none bg-cover bg-center opacity-95"
          style={{ backgroundImage: `url(${hero})` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-12 pb-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
                  <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="text-left"
            >
              <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8 font-sans">
                FIND<br />
                YOUR PATH<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#0f172a]">
                  IN TECH
                </span>
              </h1>

              <div className="flex items-start space-x-4 mb-10">
                <div className="w-1 h-16 bg-tech-accent" />
                <p
                  className="text-lg sm:text-xl text-white max-w-lg leading-relaxed font-normal"
                  style={{
                    textShadow: "0 0 2px black, 0 0 2px black, 0 0 2px black",
                  }}
                >
                  Stop guessing. TechPath uses algorithmic analysis to debug your career choices and match you with the optimal IT role in the Philippines.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/assessment"
                  className="btn-tech-primary px-8 py-4 text-base flex items-center justify-center group"
                >
                  START_ANALYSIS
                  <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform"></i>
                </Link>
                <Link
                  to="/careers"
                  className="btn-tech-outline bg-tech-secondary px-8 py-4 text-white flex items-center justify-center"
                >
                  BROWSE_DATABASE
                </Link>
              </div>

              <div
                className="mt-8 flex items-center space-x-6 text-xs font-mono text-white uppercase tracking-wider"
                style={{
                  textShadow: "0 0 2px black, 0 0 2px black, 0 0 2px black",
                }}
              >
                <span>// 9 Core Protocols</span>
                <span>// 100% Data Driven</span>
                <span>// PH Market Tuned</span>
              </div>
                </motion.div>
          </div>
        </div>
      </div>

      {/* Market Pulse Section */}
      <MarketPulse />

      {/* Value Prop / Features Section */}
      <div className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-slate-100 pb-8"
          >
            <div className="max-w-2xl">
              <h2 className="text-tech-accent font-mono font-bold tracking-widest uppercase text-xs mb-4">
                // System Features
              </h2>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
                COMPILE YOUR FUTURE.<br />WITHOUT ERRORS.
              </h3>
            </div>
            <p className="text-slate-500 text-sm font-mono mt-4 md:mt-0 max-w-xs text-right hidden md:block">
              Documentation for the 9 core IT career paths in the PH ecosystem.
            </p>
           </motion.div>

                   <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {features.map((feature, i) => (
   <motion.div key={i} variants={item} className="tech-card p-8 group">

                <div className="flex justify-between items-start mb-6">
                  {/* ID Number */}
                  <div className="text-4xl font-black text-tech-primary group-hover:text-tech-accent transition-colors select-none font-mono">
                    {feature.id}
                  </div>

                  {/* Icon Box */}
                  <div className="w-8 h-8 bg-slate-50 border border-slate-200 flex items-center justify-center rounded-sm">
                    <i
                      className={`fa-solid ${feature.icon} text-sm text-tech-accent transition-transform duration-300 group-hover:scale-110`}
                    />
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-slate-900 font-mono mb-3 uppercase">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-slate-600 leading-relaxed text-sm">{feature.description}</p>

                {/* Hover bar */}
                <div className="mt-8 w-full h-1 bg-slate-100 overflow-hidden">
                  <div className="h-full bg-tech-accent w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
                </div>
                 </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default Home;
