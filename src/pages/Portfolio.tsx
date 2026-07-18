import { useState } from 'react';
import { projects } from '../data';
import { Cpu, Eye, ExternalLink, Calendar, UserCheck, TrendingUp } from 'lucide-react';

interface PortfolioProps {
  darkMode: boolean;
  setActivePage: (page: string) => void;
}

export default function Portfolio({ darkMode, setActivePage }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Logistics & Supply Chain', 'Healthcare Enterprise', 'Retail & POS Systems', 'IoT & Automation'];

  const filteredProjects = activeCategory === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-20">
      
      {/* 1. Header Banner */}
      <section className="text-left max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/10 text-brand-royal">
          Our Track Record
        </div>
        <h1 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Architecting High-Speed Solutions<br />
          <span className="bg-gradient-to-r from-brand-royal to-cyan-400 bg-clip-text text-transparent">
            For World Leaders
          </span>
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Review our professional software portfolio. We engineer responsive Client Portals, heavy SQL Server indices, and real-time synchronization modules that deliver concrete, high-value metrics.
        </p>
      </section>

      {/* 2. Category Filters */}
      <section className="flex flex-wrap items-center gap-2 pb-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4.5 py-2.5 rounded-full text-xs font-semibold border active:scale-95 transition-all cursor-pointer ${
              activeCategory === cat
                ? 'bg-brand-royal text-white border-brand-royal shadow-md shadow-brand-royal/20'
                : darkMode
                  ? 'border-slate-800 hover:bg-slate-800/80 hover:border-slate-700 text-slate-300'
                  : 'border-slate-200 hover:bg-slate-100 text-slate-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* 3. Filtered Project Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((proj) => (
          <div
            key={proj.id}
            className={`rounded-3xl border overflow-hidden flex flex-col justify-between group hover:border-brand-royal/40 transition-all ${
              darkMode ? 'bg-slate-900/20 border-slate-800' : 'bg-white border-slate-200'
            }`}
          >
            {/* Visual Header */}
            <div className="h-56 relative overflow-hidden bg-slate-900">
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
              
              {/* Category tag bubble */}
              <span className="absolute bottom-4 left-4 px-3 py-1 bg-brand-royal text-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow-md">
                {proj.category}
              </span>
            </div>

            {/* Content Body */}
            <div className="p-6 text-left space-y-4 flex-1 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-500 font-medium">
                  <span className="flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5" /> Client: {proj.client || 'N/A'}
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider">Proj_No // {proj.id}</span>
                </div>

                <h4 className={`text-base sm:text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  {proj.title}
                </h4>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {proj.description}
                </p>

                {proj.metrics && (
                  <div className="p-3 rounded-xl bg-brand-royal/5 border border-brand-royal/10 text-brand-royal text-xs font-semibold flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 shrink-0" />
                    <span>METRIC: {proj.metrics}</span>
                  </div>
                )}
              </div>

              {/* Technologies matrix */}
              <div className="pt-4 border-t border-slate-800/10 space-y-3">
                <div className="flex flex-wrap gap-1.5">
                  {proj.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2 py-0.5 rounded font-mono text-[9px] font-bold tracking-wide uppercase ${
                        darkMode ? 'bg-slate-900 text-slate-400' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

    </div>
  );
}
