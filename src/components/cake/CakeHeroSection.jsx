import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Calendar, MapPin, Phone, Ticket } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import { RegistrationButton } from '../RegistrationButton';

const HERO_LINES = [
  { text: 'CAKE COMPETITION 2026', gold: false },
  { text: 'A CELEBRATION OF BAKING,', gold: false },
  { text: 'CREATIVITY & TALENT!', gold: true },
];

const TICKER_ITEMS = [
  'KOVILPATTI & TIRUNELVELI, GET READY FOR A SWEET SHOWDOWN!',
  '13 DEC 2026: OSCAR INSTITUTE OF SCIENCE AND MANAGEMENT, KOVILPATTI',
  '19 DEC 2026: AAR ROYAL PARK, TIRUNELVELI',
  'EXCITING PRIZES AWAIT!',
  'REGISTRATION FEE: ₹100',
  'OPEN TO EVERYONE: HOME BAKERS | PROFESSIONALS | STUDENTS | BAKING ENTHUSIASTS',
  'ORGANIZED BY THEZAR EVENTS',
];

export function CakeHeroSection({ heroImage = '/images/cake-showcase.jpg' }) {
  const cake = eventConfig.cakeShowdown;
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const handleExplore = (e, targetId = '#cake-about') => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section ref={heroRef} id="cake-home" className="relative w-full bg-[#641C32] text-[#FAF7F0]">
      {/* Viewport-fitted parallax banner paired with the gold ticker ribbon at the fold */}
      <div className="relative min-h-[calc(100svh-40px)] flex items-center justify-center overflow-hidden pt-20 sm:pt-28 lg:pt-32 pb-8 sm:pb-12 lg:pb-14">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={heroImage}
            alt="Cake Competition 2026 celebration cake showcase in Kovilpatti and Tirunelveli"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        <div aria-hidden="true" className="absolute inset-0 bg-[#3B0C1C]/78" />

        <div className="relative z-10 page-shell text-center">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="mb-3 min-[375px]:mb-4 sm:mb-5 inline-block rounded bg-[#D5B477] px-3.5 sm:px-4 py-1.5 text-[10px] min-[375px]:text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#252329] shadow"
            >
              {cake.organizer} | Kovilpatti (13 Dec) • Tirunelveli (19 Dec)
            </motion.div>

            <p className="mb-2 min-[375px]:mb-2.5 sm:mb-3 text-[11px] min-[375px]:text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FFE082]">
              {cake.tagline}
            </p>

            <h1 className="font-serif text-[1.22rem] min-[375px]:text-[1.6rem] sm:text-4xl lg:text-5xl xl:text-[3.4rem] font-bold uppercase leading-[1.15] tracking-tight text-[#FAF7F0] drop-shadow-sm">
              {HERO_LINES.map((line, idx) => (
                <span key={line.text} className="block overflow-hidden">
                  <motion.span
                    initial={{ y: '105%' }}
                    animate={{ y: '0%' }}
                    transition={{
                      duration: 0.7,
                      delay: 0.14 + idx * 0.11,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={`block ${line.gold ? 'text-[#FFE082]' : ''}`}
                  >
                    {line.text}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.65, delay: 0.45 }}
              className="mx-auto my-3 min-[375px]:my-4 sm:my-6 h-0.5 sm:h-1 w-20 sm:w-24 bg-[#E6B32E] origin-center"
            />

            <p className="text-sm min-[375px]:text-lg sm:text-xl lg:text-2xl font-bold uppercase tracking-wide text-[#FFE082]">
              EXCITING PRIZES AWAIT!
            </p>

            <p className="mx-auto mt-2.5 min-[375px]:mt-3.5 sm:mt-4 max-w-3xl text-xs min-[375px]:text-sm sm:text-base lg:text-lg leading-relaxed text-[#FAF7F0]/92">
              {cake.description} Open to Home Bakers, Professionals, Students, and Baking
              Enthusiasts. Registration Fee: <strong>{cake.fee}</strong>.
            </p>

            <div className="mt-4 min-[375px]:mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-2.5 min-[375px]:gap-3.5 sm:gap-4">
              <RegistrationButton
                href={cake.registrationUrl}
                variant="gold"
                size="lg"
                className="w-full sm:w-auto"
              >
                Register Now &amp; Be Part of the Celebration!
              </RegistrationButton>

              <a
                href="#cake-about"
                onClick={(e) => handleExplore(e, '#cake-about')}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border-2 border-[#FAF7F0] bg-transparent px-8 py-2.5 sm:py-3.5 text-xs min-[375px]:text-sm sm:text-base font-bold uppercase tracking-wide text-[#FAF7F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF7F0] hover:text-[#641C32]"
              >
                Explore Competition
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Horizontal Ticker */}
      <div className="overflow-hidden bg-[#D5B477] text-[#252329] py-2.5 border-y border-[#b9934f]">
        <div className="marquee-track flex w-max items-center gap-8 text-xs font-bold uppercase tracking-wider">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#641C32]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Warm White/Ivory Fully Clickable Event Details Strip */}
      <div className="bg-white text-[#252329] border-b border-[#E5DDD0]">
        <div className="page-shell">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5DDD0]">
            <a
              href="#cake-about"
              onClick={(e) => handleExplore(e, '#cake-about')}
              className="group flex items-start gap-3 py-5 sm:px-4 first:sm:pl-0 transition-colors hover:bg-[#FAF7F0]"
            >
              <Calendar className="mt-1 h-5 w-5 shrink-0 text-[#641C32]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-xs font-bold uppercase text-[#842D49] group-hover:underline">
                  When
                </span>
                <div className="mt-0.5 space-y-1">
                  {eventConfig.editions.map((ed) => (
                    <span
                      key={ed.id}
                      className="block font-serif text-sm sm:text-[15px] font-bold text-[#252329] leading-snug"
                    >
                      {ed.date}{' '}
                      <span className="font-sans text-xs font-semibold text-[#641C32]">
                        ({ed.city})
                      </span>
                    </span>
                  ))}
                </div>
              </div>
            </a>

            <div className="flex items-start gap-3 py-5 sm:px-5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#641C32]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-xs font-bold uppercase text-[#842D49]">
                  Where (2 Venues)
                </span>
                <div className="mt-0.5 space-y-1.5">
                  {eventConfig.editions.map((ed) => (
                    <a
                      key={ed.id}
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        ed.venue
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-start gap-1 font-serif text-xs sm:text-sm font-bold text-[#252329] leading-snug hover:text-[#641C32]"
                    >
                      <span className="group-hover:underline">{ed.venue}</span>
                      <ArrowUpRight className="mt-0.5 h-3 w-3 shrink-0 text-[#842D49]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <a
              href={cake.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 py-5 sm:px-5 transition-colors hover:bg-[#FAF7F0]"
            >
              <Ticket className="mt-1 h-5 w-5 shrink-0 text-[#641C32]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#842D49] group-hover:underline">
                  <span>Registration Fee</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="mt-0.5 block font-serif text-base font-bold text-[#641C32]">
                  {cake.fee} (Open to Everyone)
                </span>
                <span className="mt-0.5 block text-xs text-[#5C555B]">
                  Click here to register online
                </span>
              </div>
            </a>

            <a
              href={`tel:${cake.phone.replace(/\s+/g, '')}`}
              className="group flex items-start gap-3 py-5 sm:px-5 last:lg:pr-0 transition-colors hover:bg-[#FAF7F0]"
            >
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#641C32]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-xs font-bold uppercase text-[#842D49] group-hover:underline">
                  Helpline
                </span>
                <span className="mt-0.5 block font-serif text-base font-bold text-[#252329]">
                  {cake.phone}
                </span>
                <span className="mt-0.5 block text-xs text-[#5C555B]">
                  Organized by {cake.organizer}
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
