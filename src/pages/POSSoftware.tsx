import React, { useState } from 'react';
import { 
  CheckCircle2, Laptop, Smartphone, Database, RefreshCw, 
  QrCode, Printer, Users, BarChart3, Layers, ShoppingBag,
  Store, Shirt, Wrench, Utensils, BookOpen, MessageSquare, 
  Phone, Shield, Activity, FileSpreadsheet, Percent, Award, ChevronRight
} from 'lucide-react';

const POSDemo = React.lazy(() => import('../components/POSDemo'));

interface POSSoftwareProps {
  darkMode: boolean;
  setActivePage: (page: string) => void;
}

export default function POSSoftware({ darkMode, setActivePage }: POSSoftwareProps) {
  const [activeCategory, setActiveCategory] = useState<string>('General Store');

  const businessCategories = [
    { name: 'General Store', icon: Store, desc: 'Supermarkets, general grocers, and wholesale marts.' },
    { name: 'Pharmacy', icon: Activity, desc: 'Medical stores with batch tracking and expiry alerts.' },
    { name: 'Garments', icon: Shirt, desc: 'Clothing boutiques, apparel shops, and footwear retailers.' },
    { name: 'Spare Parts', icon: Wrench, desc: 'Automotive spares, hardware stores, and machinery shops.' },
    { name: 'Stationery', icon: BookOpen, desc: 'Book shops, office supplies, and printing stores.' },
    { name: 'Restaurant', icon: Utensils, desc: 'Dine-in, fast food, takeaways, and cafe registers.' }
  ];

  const keyFeatures = [
    { title: 'Sales & Billing', desc: 'Fast and accurate billing system with instant print invoices and thermal receipts.', icon: ShoppingBag },
    { title: 'Purchase & Expenses', desc: 'Manage all company purchases, store expenses, and vendor outstanding payments.', icon: FileSpreadsheet },
    { title: 'Customer & Supplier', desc: 'Track comprehensive user profiles, customer points ledger, and supplier histories.', icon: Users },
    { title: 'Inventory Management', desc: 'Real-time stock tracking, automatic alerts, barcode mapping, and active SKU management.', icon: Layers },
    { title: 'Reports & Analytics', desc: 'Powerful automated reports and executive graphs to scale your business revenues.', icon: BarChart3 },
    { title: 'Secure & Reliable', desc: 'Protect critical data with local redundant caches and scheduled background cloud sync.', icon: Shield },
    { title: 'Dedicated Support', desc: 'Get direct technical backup, free updates, and priority support lines 24/7.', icon: Phone }
  ];

  const powerfulFeatures = [
    { title: 'Barcode Support', desc: 'Scan and manage inventory products with zero manual typing.', icon: QrCode },
    { title: 'Invoice & Receipts', desc: 'Generate neat, customized bills, thermal slips, and custom PDF templates.', icon: Printer },
    { title: 'Payment Methods', desc: 'Accept cash, cards, bank transfers, mobile wallets, and credit tab entries.', icon: Database },
    { title: 'Discounts & Offers', desc: 'Build attractive seasonal promotions, custom item percentages, and loyalty points.', icon: Percent },
    { title: 'Stock Alerts', desc: 'Never run out of inventory with automated notification triggers for low-count items.', icon: Layers },
    { title: 'Cloud Backup', desc: 'Enjoy automatic cloud databases with active local storage during network cuts.', icon: RefreshCw },
    { title: 'Multi-Store Management', desc: 'Oversee and aggregate multiple regional branch registers from a single live login.', icon: Store },
    { title: 'Import & Export', desc: 'Quickly transfer catalog directories with standard bulk CSV and Excel sheets.', icon: FileSpreadsheet }
  ];

  const pkrPricingPlans = [
    {
      name: 'BASIC PLAN',
      price: 'PKR 9,999',
      billing: 'one-time payment',
      desc: 'An excellent entry point for solo retail outlets, grocery kiosks, and emerging shops.',
      features: [
        'Single Register device license',
        'Standard inventory management',
        'Offline billing capability',
        '1 Admin User account',
        'Standard Email support'
      ],
      cta: 'Get Basic License',
      popular: false,
      color: 'border-slate-200 bg-white'
    },
    {
      name: 'STANDARD PLAN',
      price: 'PKR 19,999',
      billing: 'one-time payment',
      desc: 'Highly recommended for active pharmacies, boutiques, apparel brands, and spare parts centers.',
      features: [
        'Up to 3 Register device licenses',
        'Complete inventory & batch expiry logs',
        'Customer loyalty points CRM ledger',
        '3 Active User accounts',
        'Priority WhatsApp & Call support'
      ],
      cta: 'Start Standard Demo',
      popular: true,
      color: 'border-brand-royal bg-gradient-to-b from-blue-50/50 to-white'
    },
    {
      name: 'PREMIUM PLAN',
      price: 'PKR 29,999',
      billing: 'one-time payment',
      desc: 'The ultimate enterprise solution for multi-register, multi-branch, and complex retail setups.',
      features: [
        'Unlimited Register licenses',
        'Multi-Store cloud sync module',
        'Advanced supplier transaction logs',
        'Unlimited User permissions',
        '24/7 Premium technical backup'
      ],
      cta: 'Secure Enterprise License',
      popular: false,
      color: 'border-slate-200 bg-white'
    }
  ];

  const industrySolutions = [
    { name: 'Retail Stores', image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?auto=format&fit=crop&q=80&w=200' },
    { name: 'Pharmacies', image: 'https://images.unsplash.com/photo-1586015555751-63bb77f4322a?auto=format&fit=crop&q=80&w=200' },
    { name: 'Garment Shops', image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=200' },
    { name: 'Spare Parts', image: 'https://images.unsplash.com/photo-1486006920555-c77dce18193b?auto=format&fit=crop&q=80&w=200' },
    { name: 'Stationery Shops', image: 'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=200' },
    { name: 'Restaurants', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=200' },
    { name: 'Grocery Stores', image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=200' },
    { name: 'Electronics Shops', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=200' }
  ];

  return (
    <div className={`py-8 sm:py-12 space-y-20 ${darkMode ? 'text-slate-100' : 'text-slate-800'}`}>
      
      {/* 1. MARKETING FLEX BANNER HEADER (Styled exactly like the white-blue Pakistan flyer) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-3xl border shadow-xl overflow-hidden ${
          darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50/30 border-blue-100'
        }`}>
          {/* Slogan Top-Bar */}
          <div className="bg-brand-royal text-white py-3 px-4 text-center">
            <span className="text-[10px] sm:text-xs font-black tracking-[0.2em] uppercase flex items-center justify-center gap-2">
              <Award className="w-4 h-4 text-amber-300 fill-current animate-bounce" />
              TRUSTED BY 100+ BUSINESSES NATIONWIDE
            </span>
          </div>

          <div className="p-8 sm:p-12 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-brand-royal text-white shadow-md shadow-brand-royal/15">
              ALL-IN-ONE POS ECOSYSTEM
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-6xl font-black font-display tracking-tight leading-none text-slate-900">
                NEXUSDEV <span className="text-brand-royal">POS</span>
              </h1>
              <p className="text-xs sm:text-sm font-extrabold tracking-widest text-slate-500 uppercase">
                SMART POS SOLUTION FOR YOUR BUSINESS
              </p>
            </div>

            {/* Circular Category Badges representing General Store, Pharmacy, etc */}
            <div className="grid grid-cols-2 md:grid-cols-6 gap-4 max-w-4xl mx-auto pt-4">
              {businessCategories.map((cat, idx) => (
                <div 
                  key={idx}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`p-3.5 rounded-2xl border text-center cursor-pointer transition-all active:scale-95 flex flex-col items-center gap-2 ${
                    activeCategory === cat.name
                      ? 'bg-brand-royal text-white border-brand-royal shadow-lg shadow-brand-royal/15'
                      : darkMode
                        ? 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                        : 'bg-white border-slate-200 text-slate-600 hover:border-brand-royal/30 hover:bg-slate-50'
                  }`}
                >
                  <div className={`p-2 rounded-xl transition-colors ${
                    activeCategory === cat.name ? 'bg-white/10 text-white' : 'bg-brand-royal/5 text-brand-royal'
                  }`}>
                    <cat.icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider">{cat.name}</span>
                </div>
              ))}
            </div>

            {/* Blue Divider Bar */}
            <div className={`hidden md:flex items-center justify-around py-3 px-6 rounded-full text-[9px] font-extrabold uppercase tracking-widest text-brand-royal bg-brand-royal/5 border border-brand-royal/10 max-w-4xl mx-auto mt-6`}>
              <span>All-In-One Solution</span>
              <span className="text-slate-300">•</span>
              <span>Easy To Use</span>
              <span className="text-slate-300">•</span>
              <span>100% Secure</span>
              <span className="text-slate-300">•</span>
              <span>Cloud Backup</span>
              <span className="text-slate-300">•</span>
              <span>Multi-Device Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. THE MAIN SIDE-BY-SIDE FLEX SHOWCASE (Key Features on Left, Interactive POS Sandbox on Right) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: KEY FEATURES (Exactly matching the vertical panel of the Pakistan printed flex) */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-brand-royal text-white rounded-t-3xl p-5 text-center shadow-md">
              <h3 className="text-base font-black tracking-wider uppercase font-mono">
                ✦ KEY FEATURES ✦
              </h3>
              <p className="text-[10px] text-blue-100 uppercase tracking-widest mt-0.5">
                Automating retail checkouts with high speed
              </p>
            </div>

            <div className={`p-3 rounded-b-3xl border border-t-0 space-y-2.5 shadow-sm ${
              darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-200'
            }`}>
              {keyFeatures.map((feat, idx) => (
                <div 
                  key={idx}
                  className={`p-3.5 rounded-2xl border transition-all flex gap-3 ${
                    darkMode 
                      ? 'bg-slate-950/40 border-slate-800/60 hover:border-brand-royal/30' 
                      : 'bg-slate-50/50 border-slate-100 hover:border-brand-royal/20 hover:bg-white hover:shadow-sm'
                  }`}
                >
                  <div className="p-2.5 rounded-xl bg-brand-royal/10 text-brand-royal h-fit shrink-0">
                    <feat.icon className="w-4.5 h-4.5" />
                  </div>
                  <div className="text-left space-y-0.5">
                    <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider">
                      {feat.title}
                    </h4>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                      {feat.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: THE INTERACTIVE DIGITAL POS SANDBOX (Center of printed flex) */}
          <div className="lg:col-span-8 space-y-4">
            <div className="text-left space-y-1">
              <span className="text-[9px] font-black uppercase tracking-widest text-brand-royal font-mono">
                NexusPOS Digital Simulator
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight leading-none">
                Interactive Playroom Sandbox
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed font-medium">
                Try scanning mock items, managing quantities, checkout simulations, CRM listings, and print automatic tax-itemized thermal receipts instantly!
              </p>
            </div>

            {/* High-fidelity POS Bezel Screen Container */}
            <div className="relative rounded-3xl border border-slate-200 shadow-2xl bg-slate-900 p-2 overflow-hidden">
              <div className="absolute top-0 inset-x-0 h-4 bg-slate-950 flex items-center justify-center gap-1.5 px-3 rounded-t-[10px]">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span className="text-[8px] text-slate-500 font-mono ml-auto">nexus_pos_register_01.bin</span>
              </div>
              <div className="mt-2.5 rounded-2xl overflow-hidden bg-white">
                <React.Suspense fallback={
                  <div className="min-h-[400px] flex flex-col items-center justify-center bg-slate-900 text-white gap-3 p-8">
                    <RefreshCw className="w-8 h-8 text-brand-royal animate-spin" />
                    <span className="font-mono text-xs text-slate-400">Loading interactive POS sandbox...</span>
                  </div>
                }>
                  <POSDemo darkMode={false} />
                </React.Suspense>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. MORE POWERFUL FEATURES (Symmetrical Grid from lower half of printed flex) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] font-black tracking-widest text-brand-royal uppercase font-mono">
            Unrivaled Efficiency
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
            MORE POWERFUL FEATURES
          </h2>
          <div className="w-12 h-1 bg-brand-royal mx-auto mt-2 rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {powerfulFeatures.map((feat, idx) => (
            <div
              key={idx}
              className={`p-5 rounded-2xl border text-left flex flex-col justify-between gap-4 transition-all hover:border-brand-royal/40 hover:shadow-lg ${
                darkMode ? 'bg-slate-900/30 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="space-y-3">
                <div className="p-2.5 rounded-xl bg-brand-royal/10 text-brand-royal w-fit">
                  <feat.icon className="w-5 h-5" />
                </div>
                <h4 className="text-xs font-black text-slate-900 uppercase tracking-wider">
                  {feat.title}
                </h4>
                <p className="text-[11px] text-slate-500 leading-relaxed font-semibold">
                  {feat.desc}
                </p>
              </div>
              <div className="text-[9px] font-black uppercase text-brand-royal tracking-widest flex items-center gap-1 mt-1">
                Included <ChevronRight className="w-3 h-3" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. INDUSTRY SOLUTIONS GRID (Photographic Category bento matching bottom left of printed flex) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] font-black tracking-widest text-brand-royal uppercase font-mono">
            Optimized Verticals
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
            INDUSTRY SOLUTIONS
          </h2>
          <div className="w-12 h-1 bg-brand-royal mx-auto mt-2 rounded-full" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {industrySolutions.map((ind, idx) => (
            <div 
              key={idx}
              className="relative aspect-video rounded-2xl overflow-hidden group border border-slate-200/80 cursor-pointer shadow-sm hover:shadow-md transition-all"
            >
              <img 
                src={ind.image} 
                alt={ind.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent flex items-end p-4 text-left">
                <div>
                  <h4 className="text-xs sm:text-sm font-black text-white uppercase tracking-wider">
                    {ind.name}
                  </h4>
                  <span className="text-[9px] font-extrabold text-blue-300 uppercase tracking-widest">
                    Ready Setup
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. SIMPLE PRICING TABLES (Actual PKR License Pricing from printed flex!) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center max-w-xl mx-auto space-y-2">
          <span className="text-[10px] font-black tracking-widest text-brand-royal uppercase font-mono">
            ONE-TIME LICENSE COST
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
            SIMPLE PRICING
          </h2>
          <p className="text-xs text-slate-500 font-medium">
            Pay once and own the license forever. No monthly subscription traps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pkrPricingPlans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-3xl border p-6 sm:p-8 text-left flex flex-col justify-between gap-6 relative transition-all ${
                plan.popular 
                  ? 'scale-105 shadow-xl border-brand-royal' 
                  : 'shadow-md hover:border-slate-300'
              } ${plan.color}`}
            >
              {plan.popular && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-royal text-white rounded-full text-[9px] font-black tracking-wider uppercase shadow-md">
                  ★ MOST POPULAR ★
                </span>
              )}

              <div className="space-y-4 text-slate-900">
                <div>
                  <h4 className="text-sm font-black tracking-wider text-slate-900 uppercase">
                    {plan.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 mt-1.5 font-medium leading-relaxed">
                    {plan.desc}
                  </p>
                </div>

                <div className="flex items-baseline gap-1 pt-2 border-b pb-4 border-slate-100">
                  <span className="text-3xl sm:text-4xl font-black font-mono text-brand-royal">
                    {plan.price}
                  </span>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                    /{plan.billing}
                  </span>
                </div>

                <ul className="space-y-3 pt-2 text-xs font-semibold text-slate-600">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2.5 text-[11px]">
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
                className={`w-full py-3 rounded-full font-black text-xs text-center cursor-pointer active:scale-95 transition-all uppercase tracking-wider ${
                  plan.popular
                    ? 'bg-brand-royal text-white hover:bg-brand-royal/95 shadow-md shadow-brand-royal/10'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 6. WHY CHOOSE NEXUSDEV POS? & WHATSAPP DIRECTORY (Printed Flyer Footer Panel) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`rounded-3xl border p-8 sm:p-12 text-left grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden relative ${
          darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-gradient-to-br from-blue-50 via-white to-blue-50/20 border-blue-100'
        }`}>
          {/* Why Choose side */}
          <div className="lg:col-span-7 space-y-5">
            <span className="text-[9px] font-black uppercase tracking-widest text-brand-royal font-mono">
              Unrivaled Quality
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
              WHY CHOOSE NEXUSDEV POS?
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {[
                'User-friendly Interface',
                'Fast & Reliable Performance',
                'Regular Software Updates',
                'Affordable PKR Pricing',
                'Local Support in Pakistan',
                '100% Client Satisfaction Guaranteed'
              ].map((point, idx) => (
                <div key={idx} className="flex items-center gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-brand-royal/10 text-brand-royal flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-bold text-slate-700">{point}</span>
                </div>
              ))}
            </div>

            {/* Service badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-100">
              {[
                'FREE DEMO',
                'FREE INSTALLATION',
                '7 DAYS SUPPORT',
                '100% DATA SECURE'
              ].map((badge, idx) => (
                <div key={idx} className="bg-white border border-slate-100 rounded-xl p-2.5 text-center shadow-sm">
                  <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest block">
                    {badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Call / WhatsApp panel side (Flyer visual element) */}
          <div className="lg:col-span-5 bg-white border border-blue-100 rounded-3xl p-6 shadow-lg text-center space-y-5 relative">
            <div className="absolute top-0 right-0 transform translate-x-3 -translate-y-3 bg-emerald-500 text-white text-[8px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-md animate-pulse">
              Active Now
            </div>

            <div className="space-y-1">
              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-500 font-mono">
                Call / WhatsApp Contact Desk
              </span>
              <h3 className="text-2xl font-black text-slate-900 font-mono tracking-tight text-emerald-600">
                03189105623
              </h3>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">
                MUHAMMAD UMAIR
              </p>
              <p className="text-[10px] text-slate-400 font-semibold leading-none">
                KPK Swabi, Pakistan (We Provide Support All Over Pakistan)
              </p>
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <a
                href="https://wa.me/923189105623"
                target="_blank"
                referrerPolicy="no-referrer"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white rounded-full text-xs font-black uppercase tracking-widest shadow-md shadow-emerald-500/10 flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                Start Chat on WhatsApp
              </a>
              <a
                href="tel:923189105623"
                className="w-full py-3 border border-slate-200 hover:bg-slate-50 text-slate-700 active:scale-95 rounded-full text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-all"
              >
                <Phone className="w-4 h-4" />
                Call Agent Directly
              </a>
            </div>

            {/* Quick Flyer QR code representation */}
            <div className="flex items-center justify-center gap-3 pt-3 border-t border-slate-100">
              <div className="p-1.5 border border-slate-100 rounded-xl bg-slate-50 shadow-inner">
                <QrCode className="w-10 h-10 text-slate-800" />
              </div>
              <div className="text-left">
                <span className="text-[10px] font-black text-slate-900 tracking-wider uppercase block">
                  SCAN ME TO BEGIN
                </span>
                <span className="text-[9px] text-slate-400 font-semibold uppercase leading-none">
                  www.nexusdev.com
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}

