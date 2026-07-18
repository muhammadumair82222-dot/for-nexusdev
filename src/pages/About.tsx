import { Users, Award, ShieldAlert, Rocket, Heart, HelpCircle, ChevronRight, User } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutProps {
  darkMode: boolean;
  setActivePage: (page: string) => void;
}

export default function About({ darkMode, setActivePage }: AboutProps) {
  const values = [
    {
      title: 'Technical Mastery',
      desc: 'We do not compromise. We build high-speed solutions backed by solid typing (TypeScript), reliable database models (SQL Server), and lightning execution environments (.NET & Node).',
      icon: Rocket
    },
    {
      title: 'Architectural Integrity',
      desc: 'Your business secrets are safe with us. We practice zero-trust API mapping, strict JSON Web Token authorization schemas, and full multi-tier environment isolation.',
      icon: ShieldAlert
    },
    {
      title: 'Sincere Partnership',
      desc: 'We treat your business operations as if they were our own, offering open Slack/WhatsApp progress lines and direct access to founder expertise daily.',
      icon: Heart
    }
  ];

  const milestones = [
    { year: '2022', title: 'The Blueprint Stage', desc: 'Muhammad Umair established NexusDev with a goal to craft specialized high-performance retail billing systems.' },
    { year: '2023', title: 'NexusPOS launch', desc: 'Officially released NexusPOS Professional to early retail partners. Achieved a solid 99.9% uptime rate.' },
    { year: '2024', title: 'Enterprise Scaling', desc: 'Completed multi-branch ERP systems for logistics and healthcare agencies. Team expanded to remote developers.' },
    { year: '2025', title: 'Global Integrations', desc: 'Integrated advanced API microservices, payment tunnels, and AI parsing engines for international SaaS products.' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-24">
      
      {/* 1. HERO Blueprints */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6 text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/10 text-brand-royal">
            <Users className="w-3.5 h-3.5" /> Empowering Enterprises
          </div>
          <h1 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-[1.1] ${
            darkMode ? 'text-white' : 'text-slate-900'
          }`}>
            Our Core Mission:<br />
            <span className="bg-gradient-to-r from-brand-royal to-cyan-400 bg-clip-text text-transparent">
              Bridge Code & Commerce
            </span>
          </h1>
          <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
            At NexusDev, we believe enterprise software should be fast, intuitive, and incredibly secure. We design software models that adapt to your operations, bypassing the rigid constraints of commercial off-the-shelf bundles. Under the leadership of Muhammad Umair, we translate technical challenges into elegant digital pathways.
          </p>
          <div className="pt-2">
            <button
              onClick={() => setActivePage('contact')}
              className="px-6 py-3 bg-brand-royal hover:bg-brand-royal/95 active:scale-95 text-white rounded-full text-xs font-bold inline-flex items-center gap-1.5 shadow-md shadow-brand-royal/10 transition-all cursor-pointer"
            >
              <span>Meet with Our Team</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Founder Bio Card */}
        <div className="lg:col-span-5 relative">
          <div className={`p-6 rounded-3xl border relative overflow-hidden flex flex-col gap-4 ${
            darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'
          }`}>
            <div className="absolute top-0 right-0 w-24 h-24 bg-brand-royal/5 rounded-full filter blur-xl pointer-events-none" />

            <div className="flex items-center gap-4">
              {/* Fallback elegant founder placeholder */}
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-royal to-cyan-400 flex items-center justify-center text-white text-xl font-bold font-display shadow-md">
                MU
              </div>
              <div>
                <h4 className={`text-lg font-bold font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  Muhammad Umair
                </h4>
                <p className="text-xs text-brand-royal font-semibold">Founder & Lead Web Architect</p>
                <p className="text-[10px] text-slate-500 font-mono">Swabi, KPK, Pakistan</p>
              </div>
            </div>

            <p className={`text-xs leading-relaxed ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              "Software shouldn't feel like a chore for businesses to handle. Every button must serve an operational purpose, every database structure must scale securely, and every layout must feel premium and instantaneous. Our goal is to build long-term systems that streamline your operations."
            </p>

            <div className="flex gap-4 border-t border-slate-800/10 pt-4 text-xs">
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-500 block">Lead Specialty</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-700'}`}>Full-Stack Architect</span>
              </div>
              <div>
                <span className="text-[9px] uppercase font-bold text-slate-500 block">Experience</span>
                <span className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-700'}`}>7+ Years Engineering</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CORE VALUES */}
      <section className="space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">How We Think</span>
          <h2 className={`text-2xl sm:text-3xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Operational Principles We Stand By
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {values.map((v, i) => (
            <div
              key={i}
              className={`p-6 rounded-3xl border text-left space-y-4 hover:border-brand-royal/40 transition-all ${
                darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="p-3 rounded-2xl bg-brand-royal/10 text-brand-royal w-fit">
                <v.icon className="w-5 h-5" />
              </div>
              <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                {v.title}
              </h4>
              <p className="text-xs text-slate-500 leading-relaxed">
                {v.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HISTORICAL TIMELINE */}
      <section className="space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500">Corporate Timeline</span>
          <h2 className={`text-2xl sm:text-3xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            The Story Behind Our Growth
          </h2>
        </div>

        <div className="relative max-w-3xl mx-auto pl-6 sm:pl-0">
          {/* Vertical guide line on desktop */}
          <div className="absolute left-0 sm:left-1/2 top-2 bottom-2 w-0.5 bg-slate-800/20 -translate-x-1/2" />

          <div className="space-y-8">
            {milestones.map((mil, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`relative flex flex-col sm:flex-row items-start ${
                  isEven ? 'sm:justify-start' : 'sm:justify-end'
                }`}>
                  {/* Circle Pin indicator */}
                  <div className="absolute left-0 sm:left-1/2 top-1.5 w-4.5 h-4.5 rounded-full border-4 border-brand-royal bg-brand-dark -translate-x-1/2 z-10 hidden sm:block" />

                  <div className={`w-full sm:w-[45%] text-left p-5 rounded-2xl border ${
                    darkMode ? 'bg-slate-900/20 border-slate-800' : 'bg-white border-slate-200'
                  } relative`}>
                    <span className="text-sm font-extrabold font-mono text-brand-royal">
                      {mil.year}
                    </span>
                    <h4 className={`text-sm font-extrabold mt-1 ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                      {mil.title}
                    </h4>
                    <p className="text-xs text-slate-500 leading-relaxed mt-2">
                      {mil.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
