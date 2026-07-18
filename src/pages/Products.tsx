import { ReceiptText, Layers, Users, Cpu, ArrowRight, ShieldCheck, Zap, Database } from 'lucide-react';
import { products } from '../data';

interface ProductsProps {
  darkMode: boolean;
  setActivePage: (page: string) => void;
}

const iconMap: Record<string, any> = {
  ReceiptText,
  Layers,
  Users
};

export default function Products({ darkMode, setActivePage }: ProductsProps) {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-24">
      
      {/* 1. Header Banner */}
      <section className="text-left max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/10 text-brand-royal">
          Our Products
        </div>
        <h1 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          SaaS Suites & Automation Engines<br />
          <span className="bg-gradient-to-r from-brand-royal to-cyan-400 bg-clip-text text-transparent">
            Ready For Deployment
          </span>
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Discover our plug-and-play corporate ecosystem products. Engineered with state-of-the-art algorithms, offline capabilities, and instant API configurations to align with standard global businesses.
        </p>
      </section>

      {/* 2. Product Blocks */}
      <section className="space-y-12">
        {products.map((prod, idx) => {
          const IconComponent = iconMap[prod.icon] || Cpu;
          const isEven = idx % 2 === 0;

          return (
            <div
              key={prod.id}
              className={`rounded-3xl border p-6 sm:p-10 flex flex-col lg:flex-row gap-10 items-center hover:border-brand-royal/30 transition-all ${
                darkMode ? 'bg-slate-900/25 border-slate-800' : 'bg-slate-50 border-slate-200'
              } ${!isEven ? 'lg:flex-row-reverse' : ''}`}
            >
              {/* Product Info Column */}
              <div className="flex-1 text-left space-y-6">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-brand-royal/10 text-brand-royal">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-bold tracking-widest text-brand-royal font-mono">
                      PRODUCT // {prod.id}
                    </span>
                    <h3 className={`text-xl sm:text-2xl font-bold font-display leading-none mt-0.5 ${
                      darkMode ? 'text-white' : 'text-slate-900'
                    }`}>
                      {prod.title}
                    </h3>
                  </div>
                </div>

                <p className="text-sm font-semibold text-brand-royal font-display">
                  "{prod.tagline}"
                </p>

                <p className="text-xs text-slate-500 leading-relaxed">
                  {prod.description}
                </p>

                <div className="space-y-3.5 border-t border-slate-800/10 pt-5">
                  <h5 className={`text-xs font-bold uppercase tracking-wider ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                    Key Product Modules
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-500">
                    {prod.features.map((feat, i) => (
                      <div key={i} className="flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-brand-royal shrink-0 mt-2" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTAs */}
                <div className="pt-4 flex flex-wrap gap-4">
                  {prod.demoUrl === 'pos-demo' ? (
                    <button
                      onClick={() => {
                        setActivePage('pos-software');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-5 py-3 bg-brand-royal hover:bg-brand-royal/90 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-brand-royal/10 transition-all cursor-pointer animate-pulse"
                    >
                      <span>Launch Live POS Playroom</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={() => {
                        setActivePage('contact');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="px-5 py-3 bg-brand-royal hover:bg-brand-royal/90 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-brand-royal/10 transition-all cursor-pointer"
                    >
                      <span>Schedule Enterprise Demo</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Graphical illustration / placeholder mock column */}
              <div className="flex-1 w-full relative">
                <div className={`p-6 rounded-2xl border text-left font-mono text-[11px] space-y-3 shadow-lg ${
                  darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-400' : 'bg-slate-900 border-slate-700 text-slate-300'
                }`}>
                  <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                    <span className="text-[9px] uppercase font-bold text-slate-500">nexus_{prod.id}_config</span>
                    <span className="text-emerald-400">● status: operational</span>
                  </div>
                  
                  {prod.id === 'nexus-pos' && (
                    <div className="space-y-1.5">
                      <p className="text-brand-royal">Initialized: POS local indexing complete.</p>
                      <p>&gt; Offline transactions buffer size: 5,000 invoices</p>
                      <p className="text-cyan-400">&gt; WebSockets sync socket: wss://pos.nexusdev.com/live</p>
                      <p className="text-emerald-400">&gt; Memory usage: 14.5MB (Highly Optimized)</p>
                    </div>
                  )}

                  {prod.id === 'nexus-erp' && (
                    <div className="space-y-1.5">
                      <p className="text-brand-royal">Active core models: HRM, Finance, Logistics, TaxLedger</p>
                      <p>&gt; Multi-warehouse sync: 3 locations running active threads</p>
                      <p className="text-amber-500">&gt; Active database instances: MS SQL server pools active</p>
                      <p className="text-emerald-400">&gt; Automated weekly balance statements compiled</p>
                    </div>
                  )}

                  {prod.id === 'nexus-crm' && (
                    <div className="space-y-1.5">
                      <p className="text-brand-royal">Omnichannel gateways check: WhatsApp (OK), SMTP (OK)</p>
                      <p>&gt; Lead funnel status: 28 leads processed today</p>
                      <p className="text-cyan-400">&gt; Smart NLP prompt automation: active</p>
                      <p className="text-emerald-400">&gt; Weekly pipeline win projections: +12.4% confidence</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </section>

    </div>
  );
}
