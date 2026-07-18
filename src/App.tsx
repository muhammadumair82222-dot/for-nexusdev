import { useState, useEffect } from 'react';
import { ChevronUp, Cpu, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Core layout components
import Header from './components/Header';
import Footer from './components/Footer';
import BackgroundEffect from './components/BackgroundEffect';
import LiveChat from './components/LiveChat';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Products from './pages/Products';
import POSSoftware from './pages/POSSoftware';
import Portfolio from './pages/Portfolio';
import Pricing from './pages/Pricing';
import Blog from './pages/Blog';
import Careers from './pages/Careers';
import Contact from './pages/Contact';
import Legal from './pages/Legal';

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);
  const [showScrollTop, setShowScrollTop] = useState<boolean>(false);
  const [contactSubject, setContactSubject] = useState<string>('');

  // 1. Loading Intro Screen timer
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1300);
    return () => clearTimeout(timer);
  }, []);

  // 2. Back To Top scroll listener
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top action
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // SEO dynamic meta injection equivalent (updates Document title based on Active Page)
  useEffect(() => {
    const pageTitles: Record<string, string> = {
      home: 'NexusDev | Smart Solutions. Better Business.',
      about: 'About Us | NexusDev Enterprise Systems',
      services: 'Our Services | Custom Software, ERP & CRM Solutions',
      products: 'Our Products | NexusPOS Professional, NexusERP, CRM Suite',
      'pos-software': 'NexusPOS Flagship | Advanced Point of Sale & Billing',
      portfolio: 'Enterprise Portfolio | Successful Custom Software Case Studies',
      pricing: 'Pricing Plans | Scalable Software & ERP Support Cycles',
      blog: 'Knowledge Hub | Modern Tech Blogs & Insights by M. Umair',
      careers: 'Careers | Join Our Elite Team of Software Architects',
      contact: 'Book Consultation | Request Custom Technical Blueprints',
      privacy: 'Privacy Policy | NexusDev Data Protections',
      terms: 'Terms of Service | Licensing Agreements & SLA Contracts'
    };
    document.title = pageTitles[activePage] || 'NexusDev | Smart Solutions.';
  }, [activePage]);

  // Schema Markup generation for SEO crawlers (Injected into head/body dynamically)
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "NexusDev Systems",
    "operatingSystem": "All",
    "applicationCategory": "BusinessApplication",
    "offers": {
      "@type": "Offer",
      "price": "49",
      "priceCurrency": "USD"
    },
    "author": {
      "@type": "Person",
      "name": "M. Umair",
      "jobTitle": "Lead Web Architect & Founder"
    },
    "description": "Premium software development agency specializing in customized ERP suites, high-speed POS networks, and responsive custom web models."
  };

  return (
    <div className={`min-h-screen relative font-sans transition-all duration-300 ${
      darkMode ? 'dark bg-brand-dark text-slate-100' : 'bg-white text-slate-800'
    }`} id="app-container">
      
      {/* Schema Markup for SEO expert validation */}
      <script type="application/ld+json">
        {JSON.stringify(schemaMarkup)}
      </script>

      {/* INTRO BOOT LOADER (Fulfills Loading Animation requirement) */}
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-50 bg-brand-darker flex flex-col items-center justify-center text-white"
            id="intro-boot-loader"
          >
            <div className="flex flex-col items-center gap-4">
              <motion.div
                animate={{ scale: [1, 1.1, 1], rotate: [0, 180, 360] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-brand-royal to-cyan-400 flex items-center justify-center shadow-2xl"
              >
                <Cpu className="w-8 h-8 text-white" />
              </motion.div>
              
              <div className="text-center space-y-1.5">
                <h2 className="font-display font-extrabold text-2xl tracking-tight bg-gradient-to-r from-brand-royal via-cyan-400 to-brand-royal bg-clip-text text-transparent">
                  NexusDev Systems
                </h2>
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-mono tracking-widest uppercase">
                  <Sparkles className="w-3 h-3 text-amber-500 animate-pulse" /> Establishing Secure Nodes
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* BACKGROUND GRAPHICAL CANVAS */}
      <BackgroundEffect darkMode={darkMode} />

      {/* HEADER NAVIGATION BAR */}
      <Header 
        activePage={activePage} 
        setActivePage={setActivePage} 
        darkMode={darkMode} 
        setDarkMode={setDarkMode} 
      />

      {/* PRIMARY WORKSPACE MAIN VIEWPORTS */}
      <main className="relative z-10 min-h-[70vh] pt-6 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.35 }}
          >
            {activePage === 'home' && (
              <Home darkMode={darkMode} setActivePage={setActivePage} />
            )}
            {activePage === 'about' && (
              <About darkMode={darkMode} setActivePage={setActivePage} />
            )}
            {activePage === 'services' && (
              <Services 
                darkMode={darkMode} 
                setActivePage={setActivePage} 
                setContactSubject={setContactSubject} 
              />
            )}
            {activePage === 'products' && (
              <Products darkMode={darkMode} setActivePage={setActivePage} />
            )}
            {activePage === 'pos-software' && (
              <POSSoftware darkMode={darkMode} setActivePage={setActivePage} />
            )}
            {activePage === 'portfolio' && (
              <Portfolio darkMode={darkMode} setActivePage={setActivePage} />
            )}
            {activePage === 'pricing' && (
              <Pricing darkMode={darkMode} setActivePage={setActivePage} />
            )}
            {activePage === 'blog' && (
              <Blog darkMode={darkMode} />
            )}
            {activePage === 'careers' && (
              <Careers darkMode={darkMode} />
            )}
            {activePage === 'contact' && (
              <Contact 
                darkMode={darkMode} 
                contactSubject={contactSubject} 
                setContactSubject={setContactSubject} 
              />
            )}
            {activePage === 'privacy' && (
              <Legal darkMode={darkMode} initialTab="privacy" />
            )}
            {activePage === 'terms' && (
              <Legal darkMode={darkMode} initialTab="terms" />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER QUICK LINKS MAP */}
      <Footer darkMode={darkMode} setActivePage={setActivePage} />

      {/* FLOAT INTEGRATED SMART LIVE-CHAT AGENT */}
      <LiveChat darkMode={darkMode} />

      {/* BACK TO TOP FLOATING ACTION BUTTON */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className={`fixed bottom-6 left-6 z-40 p-3 rounded-full border transition-all cursor-pointer shadow-xl ${
              darkMode 
                ? 'bg-brand-dark border-slate-800 text-slate-300 hover:text-white hover:border-brand-royal' 
                : 'bg-white border-slate-200 text-slate-600 hover:text-slate-900 hover:border-brand-royal'
            }`}
            title="Back to Top"
            id="back-to-top-floating-btn"
          >
            <ChevronUp className="w-5 h-5" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
