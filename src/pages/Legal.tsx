import { useState } from 'react';
import { ShieldCheck, FileText, Scale, HelpCircle } from 'lucide-react';

interface LegalProps {
  darkMode: boolean;
  initialTab?: 'privacy' | 'terms';
}

export default function Legal({ darkMode, initialTab = 'privacy' }: LegalProps) {
  const [activeTab, setActiveTab] = useState<'privacy' | 'terms'>(initialTab);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      
      {/* 1. Toggle Selector */}
      <section className="flex items-center justify-center gap-3">
        <button
          onClick={() => setActiveTab('privacy')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'privacy'
              ? 'bg-brand-royal text-white border-brand-royal shadow-md'
              : darkMode
                ? 'border-slate-800 hover:bg-slate-800 text-slate-300'
                : 'border-slate-200 hover:bg-slate-100 text-slate-600'
          }`}
        >
          <ShieldCheck className="w-4 h-4" />
          <span>Privacy Policy</span>
        </button>

        <button
          onClick={() => setActiveTab('terms')}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center gap-1.5 ${
            activeTab === 'terms'
              ? 'bg-brand-royal text-white border-brand-royal shadow-md'
              : darkMode
                ? 'border-slate-800 hover:bg-slate-800 text-slate-300'
                : 'border-slate-200 hover:bg-slate-100 text-slate-600'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Terms & Conditions</span>
        </button>
      </section>

      {/* 2. Text Content Block */}
      <section className={`p-6 sm:p-10 rounded-3xl border text-left space-y-6 ${
        darkMode ? 'bg-slate-900/10 border-slate-800 text-slate-300' : 'bg-white border-slate-200 text-slate-600'
      }`}>
        
        {activeTab === 'privacy' ? (
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-850 pb-4">
              <Scale className="w-6 h-6 text-brand-royal" />
              <div>
                <h2 className={`text-xl font-extrabold font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  Privacy Policy Matrix
                </h2>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">Last updated: July 17, 2026</p>
              </div>
            </div>

            <p className="text-xs leading-relaxed">
              At NexusDev, protecting your enterprise data security is our ultimate priority. This privacy statement documents the parameters, protocols, and data protection steps we follow across our NexusPOS and custom ERP software models.
            </p>

            <div className="space-y-3">
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                1. Data Acquisition Protocols
              </h4>
              <p className="text-xs leading-relaxed">
                We only acquire corporate identifiers, inventory quantities, phone logs, and catalog SKUs that are explicitly entered inside our active dashboards. All transactional histories processed locally inside NexusPOS are encrypted before replication to our cloud servers.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                2. Multi-Tier Security Protections
              </h4>
              <p className="text-xs leading-relaxed">
                Our servers run on sandboxed container clusters guarded by modern JSON Web Token authorization models, active TLS 1.3 encryption, and robust firewalls. Data files are segmented to prevent cross-entity visibility.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                3. Cookies & Tracking
              </h4>
              <p className="text-xs leading-relaxed">
                We utilize minimal local storage variables and essential cookies to persist dark/light theme choices, user panel states, and POS catalog registers. We never trade or share consumer tracking databases with third-party marketing entities.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-850 pb-4">
              <FileText className="w-6 h-6 text-brand-royal" />
              <div>
                <h2 className={`text-xl font-extrabold font-display ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                  Terms & Conditions Contract
                </h2>
                <p className="text-[10px] text-slate-500 font-mono mt-0.5">Last updated: July 17, 2026</p>
              </div>
            </div>

            <p className="text-xs leading-relaxed">
              These terms of service constitute a binding agreement between NexusDev Systems (founded by M. Umair) and your enterprise. By creating a sandbox account or acquiring a commercial license, you consent to these guidelines.
            </p>

            <div className="space-y-3">
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                1. Software Licensing Privilege
              </h4>
              <p className="text-xs leading-relaxed">
                NexusPOS grant a revocable, non-exclusive, non-transferable license to execute our binary platforms inside your physical branches. Reverse engineering core assembly code, server API layers, or schema structures is strictly prohibited.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                2. SLA & System Availability
              </h4>
              <p className="text-xs leading-relaxed">
                We aim for a consistent 99.99% system availability rate. However, NexusDev does not assume financial liability for temporary outages caused by regional telecommunication network breakdowns or force majeure events. Local transaction registries should be synced once internet access is restored.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className={`text-sm font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                3. Intellectual Rights
              </h4>
              <p className="text-xs leading-relaxed">
                All visual mockups, CSS styles, canvas particle code, layout Blueprints, and brand identifiers are the exclusive property of NexusDev Systems.
              </p>
            </div>
          </div>
        )}

      </section>

    </div>
  );
}
