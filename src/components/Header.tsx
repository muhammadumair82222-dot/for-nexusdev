import { useState } from 'react';
import { 
  Sun, Moon, Menu, X, ArrowRight, ChevronDown, 
  Cpu, ReceiptText, Globe, Smartphone, Layers, Bot, Award, Users 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Logo from './Logo';

interface HeaderProps {
  activePage: string;
  setActivePage: (page: string) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
}

export default function Header({ activePage, setActivePage, darkMode, setDarkMode }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);

  const mainNavItems = [
    { label: 'Home', value: 'home' },
    { label: 'Services', value: 'services', hasDropdown: true },
    { label: 'Products', value: 'products', hasDropdown: true },
    { label: 'NexusPOS', value: 'pos-software', badge: 'Flagship' },
    { label: 'Portfolio', value: 'portfolio' },
    { label: 'Pricing', value: 'pricing' },
    { label: 'Blog', value: 'blog' },
    { label: 'Careers', value: 'careers', badge: 'Hiring' },
    { label: 'Contact', value: 'contact' }
  ];

  const handleNavClick = (pageValue: string) => {
    setActivePage(pageValue);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setProductsDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const servicesQuick = [
    { label: 'Custom Systems', icon: Cpu, desc: 'Bespoke corporate tools' },
    { label: 'POS Solutions', icon: ReceiptText, desc: 'Next-gen retail billing' },
    { label: 'Web Portals', icon: Globe, desc: 'SEO-optimized applications' },
    { label: 'Mobile Engineering', icon: Smartphone, desc: 'iOS & Android native apps' },
  ];

  const productsQuick = [
    { label: 'NexusPOS Professional', icon: ReceiptText, desc: 'The modern billing hub' },
    { label: 'NexusERP Enterprise', icon: Layers, desc: 'Unified business ecosystems' },
    { label: 'NexusCRM Suite', icon: Users, desc: 'Intelligent client operations' },
  ];

  return (
    <header className={`sticky top-0 z-40 w-full transition-all duration-300 border-b backdrop-blur-md ${
      darkMode 
        ? 'bg-brand-dark/85 border-slate-800/80 text-white' 
        : 'bg-white/85 border-slate-200/80 text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center gap-2 cursor-pointer group"
          id="brand-logo"
        >
          <Logo showText={true} darkMode={darkMode} iconSize={42} />
          <span className="text-[9px] px-1.5 py-0.5 rounded font-extrabold bg-brand-royal/10 text-brand-royal border border-brand-royal/20 h-fit self-center mt-[-4px] tracking-wider font-mono">
            GLOBAL
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {mainNavItems.map((item) => {
            const isActive = activePage === item.value;
            
            if (item.hasDropdown) {
              const isServices = item.value === 'services';
              const dropdownOpen = isServices ? servicesDropdownOpen : productsDropdownOpen;
              const setDropdownOpen = isServices ? setServicesDropdownOpen : setProductsDropdownOpen;
              const dropdownItems = isServices ? servicesQuick : productsQuick;

              return (
                <div 
                  key={item.value}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    onClick={() => handleNavClick(item.value)}
                    className={`flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-brand-royal/5 ${
                      isActive 
                        ? 'text-brand-royal font-bold bg-brand-royal/5' 
                        : darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${dropdownOpen ? 'rotate-180' : ''}`} />
                  </button>

                  {/* Dropdown Card */}
                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className={`absolute left-0 mt-1 w-72 rounded-2xl p-3 shadow-xl border ${
                          darkMode ? 'bg-brand-dark border-slate-800' : 'bg-white border-slate-200'
                        }`}
                      >
                        <div className="space-y-1">
                          {dropdownItems.map((sub) => (
                            <div
                              key={sub.label}
                              onClick={() => {
                                handleNavClick(item.value);
                                setDropdownOpen(false);
                              }}
                              className={`flex items-start gap-3 p-2.5 rounded-xl cursor-pointer transition-all ${
                                darkMode ? 'hover:bg-slate-900' : 'hover:bg-slate-50'
                              }`}
                            >
                              <div className="p-1.5 rounded-lg bg-brand-royal/10 text-brand-royal shrink-0 mt-0.5">
                                <sub.icon className="w-4 h-4" />
                              </div>
                              <div>
                                <h6 className={`text-xs font-bold ${darkMode ? 'text-white' : 'text-slate-800'}`}>
                                  {sub.label}
                                </h6>
                                <p className="text-[10px] text-slate-500 mt-0.5">{sub.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <button
                key={item.value}
                onClick={() => handleNavClick(item.value)}
                className={`relative px-3.5 py-2 rounded-xl text-sm font-semibold transition-all hover:bg-brand-royal/5 ${
                  isActive 
                    ? 'text-brand-royal font-bold bg-brand-royal/5' 
                    : darkMode ? 'text-slate-300 hover:text-white' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className={`absolute -top-1.5 -right-1 px-1.5 py-0.5 rounded-full text-[8px] font-bold tracking-wide uppercase ${
                    item.badge === 'Hiring' 
                      ? 'bg-emerald-500 text-white animate-pulse' 
                      : 'bg-brand-royal text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Header Right utilities */}
        <div className="hidden lg:flex items-center gap-3.5">
          {/* Light/Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2.5 rounded-xl border transition-all cursor-pointer ${
              darkMode 
                ? 'border-slate-800 hover:bg-slate-900 text-amber-400' 
                : 'border-slate-200 hover:bg-slate-100 text-slate-500'
            }`}
            title="Toggle Visual Mode"
            id="theme-toggle-desktop"
          >
            {darkMode ? <Sun className="w-4 h-4 animate-spin-slow" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Consultation CTA */}
          <button
            onClick={() => handleNavClick('contact')}
            className="px-6 py-2.5 rounded-full text-sm font-bold bg-brand-royal hover:bg-brand-royal/95 hover:shadow-lg hover:shadow-brand-royal/20 active:scale-95 text-white transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
            id="header-cta-desktop"
          >
            <span>Book Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Navigation controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              darkMode ? 'border-slate-800 text-amber-400' : 'border-slate-200 text-slate-500'
            }`}
            id="theme-toggle-mobile"
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              darkMode ? 'border-slate-800 text-slate-300 hover:text-white' : 'border-slate-200 text-slate-600 hover:text-slate-900'
            }`}
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className={`lg:hidden border-t overflow-hidden ${
              darkMode ? 'bg-brand-dark/95 border-slate-800' : 'bg-white/95 border-slate-200'
            }`}
          >
            <div className="px-4 py-6 space-y-2.5">
              {mainNavItems.map((item) => (
                <button
                  key={item.value}
                  onClick={() => handleNavClick(item.value)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                    activePage === item.value
                      ? 'bg-brand-royal text-white'
                      : darkMode 
                        ? 'text-slate-300 hover:bg-slate-900 hover:text-white' 
                        : 'text-slate-600 hover:bg-slate-50 hover:text-slate-950'
                  }`}
                >
                  <span>{item.label}</span>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded bg-amber-500 text-white font-extrabold text-[8px] uppercase tracking-wider">
                      {item.badge}
                    </span>
                  )}
                </button>
              ))}

              <div className="pt-4 border-t border-slate-800/10">
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full py-3 bg-brand-royal hover:bg-brand-royal/95 active:scale-95 text-white rounded-full text-sm font-bold text-center flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-md shadow-brand-royal/10"
                >
                  <span>Book Consultation</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
