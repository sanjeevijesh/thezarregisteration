import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Calendar, MapPin, Menu, Phone, X } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { RegistrationButton } from './RegistrationButton';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Highlights', href: '#highlights', id: 'highlights' },
  { label: 'Why Attend', href: '#why-attend', id: 'why-attend' },
  { label: 'Partners', href: '#partners', id: 'partners' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export function Navbar({ onOpenCakePage }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = (e, href, id) => {
    e.preventDefault();
    document.body.style.overflow = '';
    setMobileOpen(false);
    setActiveId(id);
    const target = document.querySelector(href);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      {/* Top Utility Info Bar */}
      <div
        className={`hidden md:block bg-[#4A1224] text-[#FAF7F0] text-xs border-b border-[#D5B477]/30 transition-all duration-300 ${
          scrolled ? 'h-0 overflow-hidden py-0 border-none' : 'py-2'
        }`}
      >
        <div className="page-shell flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 min-w-0">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-[#D5B477]" aria-hidden="true" />
              <span>13 Dec (Kovilpatti) &amp; 19 Dec 2026 (Tirunelveli)</span>
            </span>
            <span className="hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#D5B477]" aria-hidden="true" />
              <span>Oscar Institute, Kovilpatti &amp; AAR Royal Park, Tirunelveli</span>
            </span>
          </div>
          <div className="flex items-center gap-5 shrink-0">
            <span className="text-[#D5B477] font-semibold whitespace-nowrap">
              {eventConfig.entryLabel}
            </span>
            <a
              href={`tel:${eventConfig.contactPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-1.5 whitespace-nowrap hover:text-[#D5B477] transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#D5B477]" aria-hidden="true" />
              {eventConfig.contactPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`relative transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF7F0]/95 backdrop-blur-sm border-b border-[#E5DDD0] shadow-md py-3'
            : 'bg-[#641C32]/75 border-b border-[#FAF7F0]/15 py-3.5'
        }`}
      >
        <div className="page-shell flex items-center justify-between gap-3 sm:gap-4">
          {/* Event Identity (Wraps cleanly on 320px without ellipsis or pushing hamburger) */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home', 'home')}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1 xl:flex-initial"
            aria-label={eventConfig.eventName}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 rounded-full overflow-hidden border border-[#D5B477] bg-[#2A0B15]"
            >
              <img
                src="/images/logo-thezar.jpg"
                alt="Thezar Events logo"
                className="h-full w-full object-cover scale-[1.06]"
              />
            </motion.div>

            <div className="flex flex-col">
              <span
                className={`font-serif text-[13px] sm:text-base font-bold leading-tight transition-colors ${
                  scrolled ? 'text-[#641C32]' : 'text-[#FAF7F0]'
                }`}
              >
                {eventConfig.eventName}
              </span>
              <span
                className={`hidden sm:block text-[10px] font-semibold uppercase tracking-wide transition-colors ${
                  scrolled ? 'text-[#5C555B]' : 'text-[#D5B477]'
                }`}
              >
                {eventConfig.organizer} | {eventConfig.edition}
              </span>
            </div>
          </a>

          {/* Desktop Navigation (xl+ 1280px so links never squeeze or clip) */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-5 2xl:gap-7">
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  className={`relative py-1.5 text-xs 2xl:text-sm font-semibold uppercase tracking-wide whitespace-nowrap transition-colors ${
                    scrolled
                      ? isActive
                        ? 'text-[#641C32]'
                        : 'text-[#252329] hover:text-[#641C32]'
                      : isActive
                        ? 'text-[#D5B477]'
                        : 'text-[#FAF7F0] hover:text-[#D5B477]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className={`absolute inset-x-0 -bottom-0.5 h-0.5 ${
                        scrolled ? 'bg-[#641C32]' : 'bg-[#D5B477]'
                      }`}
                    />
                  )}
                </a>
              );
            })}

            {onOpenCakePage && (
              <a
                href="/cakecompetion"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenCakePage();
                }}
                className={`py-1.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap border-l pl-5 transition-colors ${
                  scrolled
                    ? 'border-[#D6CEC0] text-[#842D49] hover:text-[#641C32]'
                    : 'border-[#FAF7F0]/25 text-[#D5B477] hover:text-[#FAF7F0]'
                }`}
              >
                Cake Competition
              </a>
            )}
          </nav>

          {/* Desktop CTA & Mobile/Tablet Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden xl:block">
              <RegistrationButton
                variant="gold"
                size="sm"
                showIcon={false}
              >
                Register Now
              </RegistrationButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`xl:hidden flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded border transition-colors ${
                scrolled
                  ? 'border-[#641C32]/30 text-[#641C32] bg-white hover:bg-[#F1E4E4]'
                  : 'border-[#FAF7F0]/40 text-[#FAF7F0] bg-[#4A1224]/70 hover:bg-[#4A1224]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Live Reading Scroll Progress Ribbon */}
        <motion.div
          style={{ scaleX, transformOrigin: '0%' }}
          className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#D5B477]"
          aria-hidden="true"
        />
      </div>

      {/* Mobile & Tablet Dropdown Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="xl:hidden overflow-hidden bg-[#FAF7F0] text-[#252329] border-b-2 border-[#641C32] shadow-xl"
          >
            <nav aria-label="Mobile navigation" className="page-shell flex flex-col py-4">
              {NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href, item.id)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * idx }}
                  className="border-b border-[#641C32]/12 py-3 text-sm font-bold uppercase tracking-wide text-[#252329] hover:text-[#641C32]"
                >
                  {item.label}
                </motion.a>
              ))}

              {onOpenCakePage && (
                <a
                  href="/cakecompetion"
                  onClick={(e) => {
                    e.preventDefault();
                    document.body.style.overflow = '';
                    setMobileOpen(false);
                    onOpenCakePage();
                  }}
                  className="border-b border-[#641C32]/12 py-3 text-sm font-bold uppercase tracking-wide text-[#842D49] hover:text-[#641C32]"
                >
                  Cake Competition 2026
                </a>
              )}

              <div className="pt-4 pb-2">
                <RegistrationButton
                  variant="burgundy"
                  size="md"
                  className="w-full"
                  onClick={() => setMobileOpen(false)}
                >
                  Register Now
                </RegistrationButton>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
