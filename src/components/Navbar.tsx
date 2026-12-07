import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { GlassButton } from './GlassButton';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Expertise', to: '/expertise' },
  { label: 'Insights', to: '/insights' },
  { label: 'Journey', to: '/journey' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 px-4 sm:px-6 pt-3 sm:pt-4 pointer-events-none">
      <div className="max-w-[1200px] mx-auto pointer-events-auto">
        <div
          className={`flex items-center justify-between gap-4 md:gap-8 h-14 sm:h-16 px-4 sm:px-6 rounded-full transition-all duration-300 ${
            scrolled ? 'glass-nav glass-nav-scrolled' : 'glass-nav'
          }`}
        >
          {/* Zone 1: Brand Wordmark */}
          <Link
            to="/"
            className="font-display text-base sm:text-lg font-bold tracking-[0.06em] text-[#EAF4FF] whitespace-nowrap shrink-0 flex items-center"
            aria-label="SIMUL FX Home"
          >
            <span>SIMUL</span>
            <span className="text-[#52C8F5] ml-1.5">FX</span>
          </Link>

          {/* Zone 2: Primary Text Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {NAV_ITEMS.map((item) => {
              const isInsightsChild =
                item.to === '/insights' &&
                location.pathname.startsWith('/insights');
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => {
                    const active = isActive || isInsightsChild;
                    return `relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 ${
                      active
                        ? 'text-[#EAF4FF]'
                        : 'text-[#91A3BA] hover:text-[#EAF4FF]'
                    }`;
                  }}
                >
                  {({ isActive }) => {
                    const active = isActive || isInsightsChild;
                    return (
                      <>
                        <span>{item.label}</span>
                        {active && (
                          <motion.span
                            layoutId={
                              shouldReduceMotion ? undefined : 'nav-active-bar'
                            }
                            transition={{
                              type: 'spring',
                              stiffness: 420,
                              damping: 34,
                            }}
                            className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#2563EB] to-[#52C8F5]"
                          />
                        )}
                      </>
                    );
                  }}
                </NavLink>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action & Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="hidden md:block">
              <GlassButton to="/contact" variant="primary" size="sm">
                Contact
              </GlassButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-panel"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full text-[#EAF4FF] hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation-panel"
              aria-label="Mobile Navigation"
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="md:hidden mt-3 glass-panel-deep rounded-2xl p-4"
            >
              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const isInsightsChild =
                    item.to === '/insights' &&
                    location.pathname.startsWith('/insights');
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) => {
                        const active = isActive || isInsightsChild;
                        return `flex items-center justify-between min-h-[44px] px-4 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? 'bg-[#2563EB]/20 text-[#EAF4FF] border border-[#52C8F5]/30'
                            : 'text-[#91A3BA] hover:text-[#EAF4FF] hover:bg-white/5 border border-transparent'
                        }`;
                      }}
                    >
                      <span>{item.label}</span>
                      <span
                        aria-hidden="true"
                        className="text-xs text-[#52C8F5]/80"
                      >
                        &rarr;
                      </span>
                    </NavLink>
                  );
                })}
                <div className="pt-3 mt-2 border-t border-[rgba(170,205,255,0.1)]">
                  <GlassButton
                    to="/contact"
                    variant="primary"
                    size="md"
                    className="w-full"
                  >
                    Contact
                  </GlassButton>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
