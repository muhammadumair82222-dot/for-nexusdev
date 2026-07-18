import { useState } from 'react';
import { CheckCircle2, ChevronRight, HelpCircle, ArrowRight } from 'lucide-react';
import { faqs } from '../data';

interface PricingProps {
  darkMode: boolean;
  setActivePage: (page: string) => void;
}

export default function Pricing({ darkMode, setActivePage }: PricingProps) {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [expandedFaq, setExpandedFaq] = useState<string | null>(null);

  const discountRate = 0.8; // 20% discount

  const pricingTiers = [
    {
      name: 'Startup Automation',
      desc: 'Ideal for small retail businesses and single-register stores seeking modern digital catalogs.',
      monthlyPrice: 99,
      features: [
        'Custom Web App (1-3 active screens)',
        'Local database storage caching',
        'Standard Google Analytics setups',
        'Email & Support ticketing',
        'Standard JWT User security keys'
      ],
      cta: 'Book Consultation',
      popular: false
    },
    {
      name: 'Business Pro',
      desc: 'Our flagship suite. Complete multi-branch inventory tracking, dedicated admin portals, and CRM workflows.',
      monthlyPrice: 249,
      features: [
        'Complete ERP/CRM Integration (up to 8 sheets)',
        'Natively styled Mobile + Desktop responsive views',
        'Advanced SQL Server database configurations',
        'SMS & WhatsApp automatic alert triggers',
        'SLA 99.9% uptime compliance',
        'Direct Slack workspace channels with engineers'
      ],
      cta: 'Start Pro Development',
      popular: true
    },
    {
      name: 'Enterprise Corporate',
      desc: 'Dedicated servers, custom API integration tunnels, high-volume logistics routing, and predictive business matrices.',
      priceOverride: 'Custom',
      features: [
        'Unlimited operations & spatial warehouses',
        'Dedicated secure servers & database replicates',
        'Full legacy system structural code updates',
        'Disaster recovery plans & load auditing',
        'Direct SLA 99.99% system availability guarantees',
        '24/7 Priority support lines with M. Umair'
      ],
      cta: 'Request Corporate Blueprint',
      popular: false
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-24">
      
      {/* 1. Header Banner */}
      <section className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-brand-royal/10 text-brand-royal">
          Predictable Scaling
        </div>
        <h1 className={`text-3xl sm:text-5xl font-extrabold font-display tracking-tight leading-tight ${
          darkMode ? 'text-white' : 'text-slate-900'
        }`}>
          Elite Enterprise Models<br />
          <span className="bg-gradient-to-r from-brand-royal to-cyan-400 bg-clip-text text-transparent">
            With Transparent Costs
          </span>
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
          Choose a licensing cycle that aligns with your operational thresholds. No hidden setup charges, simple scaling, and priority access to dedicated backend developers on demand.
        </p>

        {/* Yearly Cycle Toggle */}
        <div className="flex items-center justify-center gap-3 pt-4">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
              billingCycle === 'monthly'
                ? 'bg-brand-royal text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Monthly Billing
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all flex items-center gap-1.5 cursor-pointer ${
              billingCycle === 'yearly'
                ? 'bg-brand-royal text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            Yearly Billing
            <span className="px-1.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[9px] font-bold uppercase">
              Save 20%
            </span>
          </button>
        </div>
      </section>

      {/* 2. Pricing Tiers Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {pricingTiers.map((tier, i) => {
          const isYearly = billingCycle === 'yearly';
          const currentPrice = tier.monthlyPrice 
            ? isYearly 
              ? Math.round(tier.monthlyPrice * discountRate) 
              : tier.monthlyPrice
            : null;

          return (
            <div
              key={i}
              className={`p-6 sm:p-8 rounded-3xl border text-left flex flex-col justify-between gap-6 relative transition-all ${
                tier.popular
                  ? 'border-brand-royal bg-gradient-to-b from-brand-royal/10 to-transparent scale-105 shadow-xl'
                  : darkMode
                    ? 'bg-slate-900/30 border-slate-800'
                    : 'bg-white border-slate-200'
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 bg-brand-royal text-white rounded-full text-[10px] font-extrabold tracking-wider uppercase shadow-md">
                  RECOMMENDED FOR ENTERPRISE
                </span>
              )}

              <div className="space-y-4">
                <div>
                  <h4 className={`text-base font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                    {tier.name}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">{tier.desc}</p>
                </div>

                <div className="flex items-baseline gap-1 pt-2">
                  <span className={`text-3xl sm:text-4xl font-extrabold font-mono ${darkMode ? 'text-white' : 'text-slate-900'}`}>
                    {tier.priceOverride ? tier.priceOverride : `$${currentPrice}`}
                  </span>
                  {currentPrice && (
                    <span className="text-xs text-slate-500 font-medium">/per month</span>
                  )}
                </div>

                {currentPrice && isYearly && (
                  <span className="text-[10px] text-emerald-400 font-semibold block">
                    Billed as ${currentPrice * 12}/year (20% discount applied)
                  </span>
                )}

                <ul className="space-y-2.5 pt-4 border-t border-slate-800/10 text-xs text-slate-500">
                  {tier.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-brand-royal shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => {
                  setActivePage('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`w-full py-3 rounded-full font-bold text-xs text-center cursor-pointer active:scale-95 transition-all ${
                  tier.popular
                    ? 'bg-brand-royal text-white hover:bg-brand-royal/95 shadow-md shadow-brand-royal/10'
                    : darkMode
                      ? 'bg-slate-800 hover:bg-slate-750 border border-slate-700 text-white'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                {tier.cta}
              </button>
            </div>
          );
        })}
      </section>

      {/* 3. FAQS SECTION */}
      <section className="space-y-12">
        <div className="text-center max-w-xl mx-auto space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-500 animate-pulse">Have Questions?</span>
          <h2 className={`text-2xl sm:text-3xl font-bold font-display ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Frequently Asked Questions
          </h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq) => {
            const isExpanded = expandedFaq === faq.id;
            return (
              <div
                key={faq.id}
                className={`p-4 sm:p-5 rounded-2xl border text-left transition-all ${
                  darkMode 
                    ? 'bg-slate-900/20 border-slate-800' 
                    : 'bg-white border-slate-100 shadow-sm'
                }`}
              >
                <button
                  onClick={() => setExpandedFaq(isExpanded ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 font-bold text-sm text-left text-slate-800 dark:text-slate-100 outline-none cursor-pointer"
                >
                  <span className="flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-brand-royal shrink-0" />
                    {faq.question}
                  </span>
                  <span className="text-slate-500">{isExpanded ? '−' : '+'}</span>
                </button>

                {isExpanded && (
                  <p className="text-xs text-slate-500 leading-relaxed mt-3 pt-3 border-t border-slate-800/10">
                    {faq.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
}
