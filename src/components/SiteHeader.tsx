import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Phone, Play, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ServicesDropdown from './ServicesDropdown';

export default function SiteHeader() {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') {
      navigate(`/#${id}`);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  const handleLogoClick = (e: React.MouseEvent) => {
    if (location.pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.replaceState(null, '', ' ');
    }
  };

  const isHome = location.pathname === '/';
  const isServiceDetail = location.pathname.startsWith('/services/') && location.pathname !== '/services';
  const hasDarkHero = isHome || isServiceDetail;
  const isDarkNavbar = hasDarkHero && !scrolled;

  const brandTitleClass = `font-display text-[10px] sm:text-xs md:text-sm font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] transition-colors duration-200 ${
    isDarkNavbar ? 'text-white' : 'text-slate-900'
  }`;

  const brandDescClass = `hidden truncate text-[10px] font-semibold tracking-wide sm:block sm:text-[11px] transition-colors duration-200 ${
    isDarkNavbar ? 'text-slate-300' : 'text-slate-600'
  }`;

  const navLinkClass = (isActive: boolean) => {
    if (isDarkNavbar) {
      return `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
        isActive ? 'text-amber-400 bg-white/10' : 'text-white/80 hover:text-white hover:bg-white/10'
      }`;
    }
    return `whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
      isActive ? 'text-amber-700 bg-amber-50' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
    }`;
  };

  const mobileLinkClass = (isActive: boolean) =>
    `block rounded-lg px-3 py-2.5 text-sm font-semibold transition-all duration-200 ${
      isActive ? 'bg-amber-50 text-amber-700' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
    }`;

  return (
    <header
      className={`fixed top-0 z-50 w-full border-b transition-all duration-300 ${
        scrolled
          ? 'border-slate-200 bg-white/95 shadow-sm shadow-slate-900/5 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
      style={{ height: 'var(--header-h, 80px)' }}
    >
      <div className="mx-auto h-full max-w-7xl px-3 sm:px-6">
        <div
          className="flex h-full items-center justify-between gap-2 sm:gap-3"
          style={{ flexWrap: 'nowrap', whiteSpace: 'nowrap' }}
        >
          <Link
            to="/"
            onClick={handleLogoClick}
            aria-label="Shiva Enterprises — Home"
            className="flex min-w-0 shrink-0 items-center gap-1.5 sm:gap-2"
          >
            <div className="flex h-8 w-8 sm:h-9 sm:w-9 md:h-10 md:w-10 shrink-0 items-center justify-center rounded-lg bg-slate-900 text-base font-black leading-none text-white sm:rounded-xl">
              S
            </div>
            <div className="min-w-0 leading-none">
              <h1 className={brandTitleClass}>
                Shiva Enterprises
              </h1>
              <p className={brandDescClass}>
                Software Development & Affiliate Marketing Agency
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-2 xl:gap-4">
            <Link to="/about" className={navLinkClass(location.pathname === '/about')}>
              About
            </Link>
            <ServicesDropdown isDarkNavbar={isDarkNavbar} />
            
            <button
              onClick={() => scrollToSection('demo')}
              className={`${navLinkClass(location.hash === '#demo')} inline-flex items-center gap-1.5`}
            >
              <Play className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-amber-600" />
              <span className="hidden xl:inline">Live Demo</span>
              <span className="xl:hidden">Demo</span>
            </button>
            <Link to="/pricing" className={navLinkClass(location.pathname === '/pricing')}>
              Pricing
            </Link>
            <Link to="/contact" className={navLinkClass(location.pathname === '/contact')}>
              Contact
            </Link>
          </nav>

          <div className="hidden lg:flex items-center gap-2 xl:gap-3">
            <a
              href="tel:7349018613"
              className={`inline-flex items-center gap-1.5 sm:gap-2 rounded-full border px-2.5 sm:px-3 py-2 font-mono text-[10px] sm:text-xs font-bold transition shadow-sm whitespace-nowrap ${
                isDarkNavbar
                  ? 'border-white/20 bg-white/10 text-white hover:border-amber-400/50 hover:bg-white/20'
                  : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-500/50 hover:text-slate-900'
              }`}
            >
              <Phone className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 text-amber-600" />
              <span>+91 7349018613</span>
            </a>
            <Link
              to="/request-proposal"
              className="inline-flex rounded-xl bg-slate-900 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-sm transition hover:bg-slate-800 hover:shadow-lg whitespace-nowrap"
            >
              Get Custom Quote
            </Link>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            className={`inline-flex items-center justify-center rounded-lg sm:rounded-xl border p-2 sm:p-2.5 lg:hidden ${
              isDarkNavbar
                ? 'border-white/20 bg-white/10 text-white hover:bg-white/20'
                : 'border-slate-200 bg-slate-50 text-slate-600'
            }`}
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-y-auto max-h-[calc(100vh-var(--header-h,64px))] border-t border-slate-200 lg:hidden bg-white/95 backdrop-blur-md"
          >
            <div className="space-y-1 p-3 pb-6 safe-area-bottom">
              <Link to="/about" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass(location.pathname === '/about')}>
                About
              </Link>
              <ServicesDropdown mobile onNavigate={() => setMobileMenuOpen(false)} />
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('services');
                }}
                className="block w-full rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                Solutions
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  scrollToSection('demo');
                }}
                className="block w-full rounded-lg px-3 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-900 transition-colors"
              >
                Live Demo
              </button>
              <Link
                to="/pricing"
                onClick={() => setMobileMenuOpen(false)}
                className={mobileLinkClass(location.pathname === '/pricing')}
              >
                Pricing Model
              </Link>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass(location.pathname === '/contact')}>
                Contact
              </Link>
              <Link to="/request-proposal" onClick={() => setMobileMenuOpen(false)} className={mobileLinkClass(location.pathname === '/request-proposal')}>
                Request Proposal
              </Link>
              <div className="pt-3 mt-2 border-t border-slate-200">
                <a
                  href="tel:7349018613"
                  className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 transition-colors"
                >
                  <Phone className="h-5 w-5 text-amber-600" />
                  <span>+91 7349018613</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
