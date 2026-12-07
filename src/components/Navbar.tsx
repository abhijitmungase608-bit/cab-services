import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, Phone, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import BrandLogo from './BrandLogo';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Our Fleet', to: '/fleet' },
  { label: 'Routes', to: '/routes' },
  { label: 'About Us', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solidHeader = !isHome || isScrolled || mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-royal-950/95 backdrop-blur-md shadow-lg border-b border-white/10'
          : 'bg-gradient-to-b from-royal-950/85 via-royal-950/40 to-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <BrandLogo />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors pb-1 border-b-2 ${
                  isActive
                    ? 'text-amber-400 border-amber-400 font-semibold'
                    : 'text-slate-100 border-transparent hover:text-amber-300'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <Link
            to="/#booking-form"
            className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-5 py-2.5 text-sm font-extrabold text-royal-950 shadow-md shadow-amber-400/20 transition-all hover:bg-amber-300 hover:-translate-y-0.5 active:translate-y-0"
          >
            Book a Cab
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Yellow Mobile Hamburger Button matching reference */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-amber-400 text-royal-950 shadow-md transition hover:bg-amber-300 lg:hidden cursor-pointer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5 stroke-[2.5]" /> : <Menu className="h-5 w-5 stroke-[2.5]" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-white/10 bg-royal-950/98 lg:hidden"
          >
            <div className="space-y-1 px-4 pt-3 pb-5">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-royal-800/80 text-amber-400 font-semibold'
                        : 'text-slate-100 hover:bg-white/5 hover:text-amber-300'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-3 flex flex-col gap-2.5">
                <a
                  href={SITE_CONFIG.phoneHref}
                  className="flex items-center justify-center gap-2 rounded-xl border border-white/15 py-2.5 text-sm font-semibold text-sky-100"
                >
                  <Phone className="h-4 w-4 text-amber-400" />
                  {SITE_CONFIG.phoneDisplay}
                </a>
                <Link
                  to="/#booking-form"
                  className="flex items-center justify-center gap-1.5 rounded-xl bg-amber-400 py-3 text-center text-sm font-bold text-royal-950 shadow-md"
                >
                  Book a Cab
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
