import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import MarketPulse from '../components/MarketPulse';
import hero from '../assets/hero.png';

/* ----------------------------------
   Feature Data
----------------------------------- */
const FEATURES = [
  {
    id: '01',
    title: 'Smart Assessment',
    icon: 'fa-robot',
    description:
      'We analyze your personality and preferences to recommend the career path that fits you best.',
  },
  {
    id: '02',
    title: 'Market Trends',
    icon: 'fa-chart-line',
    description:
      'Indicative salary ranges and difficulty ratings tailored for the Philippine tech industry.',
  },
  {
    id: '03',
    title: 'Career Guides',
    icon: 'fa-file-lines',
    description:
      'Detailed breakdowns of 9 core IT roles, including what skills you need to learn.',
  },
];

/* ----------------------------------
   Animation Variants
----------------------------------- */
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2, delayChildren: 0.4 },
  },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } as const }
};

function Home() {
  return (
    <div className="overflow-hidden bg-tech-bg">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[90vh] flex items-center border-b border-slate-200">
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-95 pointer-events-none"
          style={{ backgroundImage: `url(${hero})` }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h1 className="text-6xl sm:text-7xl md:text-8xl font-black text-slate-900 tracking-tighter leading-[0.9] mb-8">
                FIND<br />
                YOUR PATH<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f97316] to-[#0f172a]">
                  IN TECH
                </span>
              </h1>

              <div className="flex items-start gap-4 mb-10">
                <div className="w-1 h-16 bg-tech-accent" />
                <p
                  className="text-lg sm:text-xl text-white max-w-lg leading-relaxed"
                  style={{ textShadow: '0 0 2px black' }}
                >
                  Stop guessing. TechPath uses data-driven analysis to match your
                  personality and skills with the best IT career for you.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/assessment" className="btn-tech-primary px-8 py-4 group">
                  START ASSESSMENT
                  <i className="fa-solid fa-arrow-right ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/careers"
                  className="btn-tech-outline bg-tech-secondary px-8 py-4 text-white"
                >
                  EXPLORE CAREERS
                </Link>
              </div>

              <div className="mt-12 flex gap-8 text-xs font-mono text-white uppercase tracking-wider">
                <span>
                  <i className="fa-solid fa-check text-tech-accent mr-2" />
                  9 Career Paths
                </span>
                <span>
                  <i className="fa-solid fa-check text-tech-accent mr-2" />
                  PH Market Data
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= MARKET PULSE ================= */}
      <MarketPulse />

      {/* ================= FEATURES SECTION ================= */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-slate-100 pb-8"
          >
            <div className="max-w-2xl">
              <h2 className="text-tech-accent font-mono font-bold uppercase tracking-widest text-xs mb-4">
                // Features
              </h2>
              <h3 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
                PLAN YOUR FUTURE.<br />WITHOUT CONFUSION.
              </h3>
            </div>

            <p className="hidden md:block text-slate-500 text-sm font-mono max-w-xs text-right">
              Comprehensive guides for the 9 core IT career paths in the PH.
            </p>
          </motion.div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {FEATURES.map((feature) => (
              <motion.div
                key={feature.id}
                variants={itemVariants}
                className="tech-card p-8 group"
              >
                <div className="flex justify-between items-start mb-6">
                  <span className="text-4xl font-black font-mono text-tech-primary group-hover:text-tech-accent transition-colors">
                    {feature.id}
                  </span>
                  <div className="w-8 h-8 bg-slate-50 border border-slate-200 flex items-center justify-center rounded-sm">
                    <i
                      className={`fa-solid ${feature.icon} text-sm text-tech-accent group-hover:scale-110 transition-transform`}
                    />
                  </div>
                </div>

                <h3 className="text-xl font-bold font-mono uppercase mb-3">
                  {feature.title}
                </h3>

                <p className="text-slate-600 text-sm leading-relaxed">
                  {feature.description}
                </p>

                <div className="mt-8 h-1 bg-slate-100 overflow-hidden">
                  <div className="h-full bg-tech-accent w-0 group-hover:w-full transition-all duration-500" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Home;
