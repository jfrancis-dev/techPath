import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface CareerCardProps {
  career: {
    id: string;
    title: string;
    description: string;
    image: string;
    difficulty: string;
    demand: string;
    skills: string[];
    salary: {
      entry: {
        metro: string;
        province: string;
      };
    };
  };
  difficultyColor: Record<string, string>;
  demandColor: Record<string, string>;
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0 },
};

const CareerCard: React.FC<CareerCardProps> = ({
  career,
  difficultyColor,
  demandColor,
}) => {
  return (
    <motion.div
      variants={itemVariants}
      className="tech-card bg-white flex flex-col group"
    >
      {/* Image */}
      <div className="relative h-56 overflow-hidden border-b border-slate-100">
        <img
          src={career.image}
          alt={career.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/50 to-transparent" />

        {/* Badges */}
        <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
          <span
            className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase border rounded ${difficultyColor[career.difficulty]}`}
          >
            Diff: {career.difficulty}
          </span>
          <span
            className={`px-2.5 py-1 text-[10px] font-mono font-bold uppercase border rounded ${demandColor[career.demand]}`}
          >
            Demand: {career.demand}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-7 flex flex-col flex-1">
        <h3 className="text-xl font-bold font-mono uppercase mb-4 group-hover:text-tech-accent transition-colors">
          {career.title}
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed mb-6 flex-1">
          {career.description}
        </p>

        {/* Salary */}
        <div className="bg-slate-50 border border-slate-100 rounded-lg p-4 mb-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-mono font-bold uppercase text-slate-400 mb-1">
                Metro Manila
              </p>
              <p className="text-sm font-bold font-mono">
                {career.salary.entry.metro}
              </p>
            </div>
            <div className="border-l border-slate-200 pl-4">
              <p className="text-[10px] font-mono font-bold uppercase text-slate-400 mb-1">
                Provincial
              </p>
              <p className="text-sm font-bold font-mono text-slate-600">
                {career.salary.entry.province}
              </p>
            </div>
          </div>
        </div>

        {/* Skills */}
        <div className="mb-6 flex flex-wrap gap-2">
          {career.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="px-2 py-1 text-[10px] font-mono font-bold uppercase border border-slate-300 rounded shadow-sm"
            >
              {skill}
            </span>
          ))}
          {career.skills.length > 3 && (
            <span className="px-2 py-1 text-[10px] font-mono text-slate-400 bg-slate-100 border border-slate-200 rounded">
              +{career.skills.length - 3}
            </span>
          )}
        </div>

        <Link
          to={`/careers/${career.id}`}
          className="mt-auto flex items-center justify-center px-4 py-3 text-xs font-mono font-bold uppercase tracking-widest text-white bg-slate-900 hover:bg-[#f97316] transition-all rounded-lg shadow-md"
        >
          View Guide
          <i className="fa-solid fa-chevron-right ml-2" />
        </Link>
      </div>
    </motion.div>
  );
};

export default CareerCard;
