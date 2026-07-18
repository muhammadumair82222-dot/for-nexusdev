import { Cpu, ReceiptText, Globe, Smartphone, Layers, Bot, HelpCircle, ArrowRight, Check } from 'lucide-react';
import { services } from '../data';

interface ServicesProps {
  darkMode: boolean;
  setActivePage: (page: string) => void;
  setContactSubject?: (subject: string) => void;
}

const iconMap: Record<string, any> = {
  Cpu,
  ReceiptText,
  Globe,
  Smartphone,
  Layers,
  Bot
};

export default function Services({ darkMode, setActivePage, setContactSubject }: ServicesProps) {

  const handleServiceCTA = (serviceTitle: string) => {
    if (setContactSubject) {
      setContactSubject(`Inquiry regarding: ${serviceTitle}`);
    }
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-24">
      
      {/* 1. Header Banner */}
      <section className="text-left max-w-3xl space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/10 text-brand-royal">
          Our Capabilities
        </div>
        <h1 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Elite Enterprise Software<br />
          <span className="bg-gradient-to-r from-brand-royal to-cyan-400 bg-clip-text text-transparent">
            Engineered For Scale
          </span>
        </h1>
        <p className={`text-sm sm:text-base leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
          Explore our professional suite of IT development and automation services. We deploy full-stack architectures, structured SQL databases, and responsive client layouts matching strict enterprise standards.
        </p>
      </section>

      {/* 2. Detailed Service Matrices */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {services.map((service) => {
          const IconComponent = iconMap[service.icon] || Cpu;
          return (
            <div
              key={service.id}
              className={`p-6 sm:p-8 rounded-3xl border text-left flex flex-col justify-between gap-6 hover:border-brand-royal/40 transition-all group ${
                darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <div className="p-3.5 rounded-2xl bg-brand-royal/10 text-brand-royal">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <span className="text-[10px] font-bold uppercase font-mono text-slate-500">
                    Svc_Ref // {service.id}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className={`text-lg sm:text-xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {service.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    {service.description}
                  </p>
                </div>

                {/* Features & Benefits matrices */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-slate-800/10 text-xs">
                  <div>
                    <h5 className={`font-bold mb-2.5 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Core Features
                    </h5>
                    <ul className="space-y-2 text-slate-500">
                      {service.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-brand-royal shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h5 className={`font-bold mb-2.5 ${darkMode ? 'text-slate-200' : 'text-slate-800'}`}>
                      Direct Benefits
                    </h5>
                    <ul className="space-y-2 text-slate-500">
                      {service.benefits.map((ben, i) => (
                        <li key={i} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                          <span>{ben}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Service custom CTA */}
              <div className="pt-4 border-t border-slate-800/10">
                <button
                  onClick={() => handleServiceCTA(service.title)}
                  className="w-full py-3 rounded-xl font-bold text-xs bg-slate-100 hover:bg-brand-royal hover:text-white dark:bg-slate-900 dark:hover:bg-brand-royal text-brand-royal dark:text-slate-200 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <span>Inquire About {service.title}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </section>

    </div>
  );
}
