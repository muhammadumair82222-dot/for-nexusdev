import { 
  ArrowRight, Sparkles, ShieldCheck, Zap, Database, 
  Play, Users, TrendingUp, Award, CheckCircle2, ChevronRight 
} from 'lucide-react';
import { motion } from 'motion/react';
import { testimonials } from '../data';
import InteractiveThreeDShowcase from '../components/InteractiveThreeDShowcase';

interface HomeProps {
  darkMode: boolean;
  setActivePage: (page: string) => void;
}

export default function Home({ darkMode, setActivePage }: HomeProps) {
  const stats = [
    { number: '$45M+', label: 'Transactions Processed' },
    { number: '99.99%', label: 'Cloud System Uptime' },
    { number: '50+', label: 'Enterprise Clients' },
    { number: '12+', label: 'Industry Verticals' }
  ];

  const clientLogos = [
    'Apex Supermarkets',
    'AeroGroup Logistics',
    'Indus Manufacturing',
    'MedScribe Healthcare',
    'Veloce Apparel Co.'
  ];

  return (
    <div className="relative space-y-24 pb-16 overflow-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-10 lg:pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text and CTA column */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-brand-royal/10 text-brand-royal border border-brand-royal/20"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse text-amber-500" />
              <span>Next-Gen Enterprise Automation Platform</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className={`text-4xl sm:text-5xl lg:text-6xl font-extrabold font-display tracking-tight leading-[1.1] ${
                darkMode ? 'text-white' : 'text-slate-900'
              }`}
            >
              Smart Solutions.<br />
              <span className="bg-gradient-to-r from-brand-royal via-cyan-400 to-brand-royal bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
                Better Business.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`text-base sm:text-lg leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}
            >
              NexusDev engineers premier-grade software solutions, advanced custom ERP networks, and intelligent Point of Sale engines. Scale your company with high-performance architectures crafted by digital masterminds.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={() => setActivePage('contact')}
                className="px-7 py-3.5 bg-brand-royal hover:bg-brand-royal/95 text-white rounded-full text-sm font-bold flex items-center gap-1.5 shadow-lg shadow-brand-royal/25 hover:shadow-brand-royal/35 active:scale-95 transition-all cursor-pointer"
              >
                <span>Request Custom Demo</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setActivePage('pos-software')}
                className={`px-7 py-3.5 rounded-full text-sm font-bold border flex items-center gap-1.5 active:scale-95 transition-all cursor-pointer ${
                  darkMode 
                    ? 'border-slate-800 hover:bg-slate-900/70 text-slate-200 hover:border-slate-700' 
                    : 'border-slate-200 hover:bg-slate-100 text-slate-700'
                }`}
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Explore NexusPOS</span>
              </button>
            </motion.div>

            {/* Micro proof checkmarks */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs text-slate-500 font-medium">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" /> Enterprise-grade Security
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-amber-500" /> Ultra-low Latency
              </span>
              <span className="flex items-center gap-1.5">
                <Database className="w-4 h-4 text-brand-royal" /> SQL Server Backed
              </span>
            </div>
          </div>

          {/* Right Column: Stunning Interactive 3D showcase */}
          <div className="lg:col-span-6 relative flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="w-full relative"
            >
              {/* Decorative radial lighting behind mock up */}
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[400px] w-[400px] mx-auto bg-brand-royal/10 rounded-full filter blur-[80px] pointer-events-none" />
              
              <InteractiveThreeDShowcase darkMode={darkMode} />
            </motion.div>
          </div>

        </div>
      </section>

      {/* 2. TRUSTED BY / TICKER SECTION */}
      <section className="border-y py-10 overflow-hidden relative border-slate-800/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5">
          <p className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
            Engineered For High-Performance Brands Globally
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 opacity-60">
            {clientLogos.map((logo, i) => (
              <span
                key={i}
                className={`font-display font-extrabold text-sm tracking-tight ${
                  darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                } transition-colors`}
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* 3. CORE STATISTICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8" style={{ perspective: '1000px' }}>
          {stats.map((stat, i) => (
            <motion.div 
              key={i} 
              whileHover={{ 
                y: -6, 
                rotateX: 4, 
                rotateY: -4,
                boxShadow: "0 20px 40px -15px rgba(37, 99, 235, 0.12)"
              }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className={`p-6 rounded-3xl border text-center relative overflow-hidden group hover:border-brand-royal/40 transition-all cursor-pointer ${
                darkMode ? 'bg-slate-900/20 border-slate-800/80' : 'bg-slate-50 border-slate-200'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-brand-royal to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-brand-royal font-mono" style={{ transform: 'translateZ(20px)' }}>
                {stat.number}
              </h3>
              <p className="text-xs text-slate-500 font-medium mt-1 uppercase tracking-wide" style={{ transform: 'translateZ(10px)' }}>
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. COMPANY ACHIEVEMENTS BENTO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/10 text-brand-royal">
            <Award className="w-3.5 h-3.5" /> Accomplishments
          </div>
          <h2 className={`text-2xl sm:text-3xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Excellence Certified Over Time
          </h2>
          <p className="text-xs text-slate-500">
            Our technology models are audited, vetted, and tailored to provide unbeatable business value.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" style={{ perspective: '1200px' }}>
          {[
            {
              title: 'Superior Database Architecture',
              desc: 'Our enterprise modules leverage dedicated high-speed database layers (SQL Server natively) with intelligent indexing to handle continuous queries without frame throttling.',
              icon: Database,
              badge: 'Performance'
            },
            {
              title: 'Agile Custom Deliveries',
              desc: 'From custom e-commerce APIs to complex healthcare modules, our agile delivery roadmap promises 100% compliant products delivered in tight sprint blocks.',
              icon: ShieldCheck,
              badge: 'Security'
            },
            {
              title: '24/7 Redundant Client Care',
              desc: 'Every project is backed by active disaster recovery matrices, instant hot-sync back-ups, and priority support channels directly matching SLA regulations.',
              icon: CheckCircle2,
              badge: 'Support'
            }
          ].map((ach, idx) => (
            <motion.div
              key={idx}
              whileHover={{ 
                y: -8, 
                rotateX: 5, 
                rotateY: -3,
                boxShadow: "0 25px 45px -12px rgba(37, 99, 235, 0.15)"
              }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className={`p-6 rounded-3xl border text-left space-y-4 group hover:border-brand-royal/40 transition-all cursor-pointer ${
                darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'
              }`}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <div className="flex items-center justify-between" style={{ transform: 'translateZ(15px)' }}>
                <div className="p-3 rounded-2xl bg-brand-royal/10 text-brand-royal">
                  <ach.icon className="w-5 h-5" />
                </div>
                <span className={`text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 rounded ${
                  darkMode ? 'bg-slate-800 text-slate-400' : 'bg-slate-100 text-slate-500'
                }`}>
                  {ach.badge}
                </span>
              </div>
              <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`} style={{ transform: 'translateZ(25px)' }}>
                {ach.title}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed" style={{ transform: 'translateZ(10px)' }}>
                {ach.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 5. TESTIMONIALS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">
            Real Client Reviews
          </span>
          <h2 className={`text-2xl sm:text-3xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Endorsed by Leading Executives
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((test) => (
            <div
              key={test.id}
              className={`p-6 rounded-3xl border text-left flex flex-col justify-between gap-5 hover:border-brand-royal/40 transition-all ${
                darkMode ? 'bg-slate-900/30 border-slate-800/80' : 'bg-white border-slate-200/80'
              }`}
            >
              <p className={`text-xs leading-relaxed italic ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                "{test.content}"
              </p>

              <div className="flex items-center gap-3 pt-3 border-t border-slate-800/15">
                <img
                  src={test.image}
                  alt={test.name}
                  className="w-10 h-10 rounded-full object-cover shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h5 className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {test.name}
                  </h5>
                  <p className="text-[10px] text-slate-500">
                    {test.role}, <span className="text-brand-royal font-semibold">{test.company}</span>
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. CONVERSION TRIGGER PANEL */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl p-8 sm:p-12 relative overflow-hidden bg-gradient-to-tr from-[#0f172a] via-brand-darker to-[#1e1b4b] border border-slate-800 text-center space-y-6">
          {/* Decorative mesh background glow inside panel */}
          <div className="absolute inset-0 bg-brand-royal/5 filter blur-[40px] pointer-events-none" />

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mx-auto">
            <CheckCircle2 className="w-3.5 h-3.5" /> Free Initial Architecture Blueprint
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight leading-tight max-w-xl mx-auto">
            Ready to design a custom business roadmap?
          </h2>

          <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
            Discuss your target operations with Muhammad Umair and our senior designers. Receive a completely free technical roadmap, system design schema, and tailored quotation.
          </p>

          <button
            onClick={() => {
              setActivePage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-7 py-3.5 bg-brand-royal hover:bg-brand-royal/95 active:scale-95 shadow-lg shadow-brand-royal/20 text-white rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-all"
          >
            <span>Claim Free Blueprint Consultation</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
}
