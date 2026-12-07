import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Calendar, MapPin, Phone, Ticket, ArrowUpRight } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { RegistrationButton } from './RegistrationButton';

const HERO_HEADLINE_LINES = [
  { text: 'WOMEN WHO LEAD.', gold: false },
  { text: 'WOMEN WHO BUILD.', gold: false },
  { text: 'WOMEN WHO INSPIRE.', gold: true },
];

const TICKER_ITEMS = [
  `${eventConfig.organizer} PRESENTS`,
  eventConfig.edition.toUpperCase(),
  '13 DECEMBER 2026',
  'KOVILPATTI | கோவில்பட்டி',
  'FREE ENTRY | அனுமதி இலவசம்',
  'PRE-REGISTRATION MANDATORY | முன்பதிவு கட்டாயம்',
  'OSCAR INSTITUTE OF SCIENCE AND MANAGEMENT',
  "LET'S GROW TOGETHER!",
];

export function HeroSection() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '16%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);

  const handleExplore = (e, targetId = '#about') => {
    e.preventDefault();
    const el = document.querySelector(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const mapQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    eventConfig.venue
  )}`;

  return (
    <section ref={heroRef} id="home" className="relative w-full bg-[#641C32] text-[#FAF7F0]">
      {/* Viewport-fitted hero banner paired with the gold ticker ribbon at the fold */}
      <div className="relative min-h-[calc(100svh-40px)] flex items-center justify-center overflow-hidden pt-20 sm:pt-28 lg:pt-32 pb-8 sm:pb-12 lg:pb-14">
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src="/images/hero-summit.jpg"
            alt="Confident Indian women entrepreneurs networking in a modern conference hall"
            loading="eager"
            decoding="sync"
            className="h-full w-full object-cover object-center"
          />
        </motion.div>

        <div aria-hidden="true" className="absolute inset-0 bg-[#4A1224]/78" />

        <div className="relative z-10 page-shell text-center">
          <div className="mx-auto max-w-5xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="mb-3 min-[375px]:mb-4 sm:mb-5 inline-block rounded bg-[#D5B477] px-3.5 sm:px-4 py-1.5 text-[10px] min-[375px]:text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#252329] shadow"
            >
              {eventConfig.organizer} Presents | {eventConfig.edition} |{' '}
              <span className="font-tamil">கோவில்பட்டி</span>
            </motion.div>

            <p className="mb-2 min-[375px]:mb-2.5 sm:mb-3 text-[11px] min-[375px]:text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FAF7F0]/90">
              WOMEN&apos;S ENTREPRENEURSHIP MEET 2026
            </p>

            {/* Authoritative Editorial Heading */}
            <h1 className="font-serif text-[1.25rem] min-[375px]:text-[1.6rem] sm:text-4xl lg:text-5xl xl:text-[3.5rem] font-bold uppercase leading-[1.15] tracking-tight text-[#FAF7F0] drop-shadow-sm">
              {HERO_HEADLINE_LINES.map((line, idx) => (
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

            <p className="font-tamil text-sm min-[375px]:text-lg sm:text-xl lg:text-2xl font-bold text-[#FFE082]">
              வளரும் வணிகம்! உயரும் மகளிர்!
            </p>
            <p className="font-tamil mt-1 sm:mt-1.5 text-xs min-[375px]:text-sm sm:text-base text-[#FAF7F0]/90">
              உங்கள் தொழிலை அடுத்த கட்டத்திற்கு எடுத்துச் செல்ல தயாரா?
            </p>

            <p className="mx-auto mt-2.5 min-[375px]:mt-3.5 sm:mt-5 max-w-3xl text-xs min-[375px]:text-sm sm:text-base lg:text-lg leading-relaxed text-[#FAF7F0]/92">
              An exclusive gathering of visionary women, ambitious entrepreneurs, business leaders,
              and aspiring founders coming together to connect, collaborate, and create
              opportunities.
            </p>

            <div className="mt-4 min-[375px]:mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-2.5 min-[375px]:gap-3.5 sm:gap-4">
              <RegistrationButton variant="gold" size="lg" className="w-full sm:w-auto">
                Register Now
              </RegistrationButton>

              <a
                href="#about"
                onClick={(e) => handleExplore(e, '#about')}
                className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border-2 border-[#FAF7F0] bg-transparent px-8 py-2.5 sm:py-3.5 text-xs min-[375px]:text-sm sm:text-base font-bold uppercase tracking-wide text-[#FAF7F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FAF7F0] hover:text-[#641C32]"
              >
                Explore the Event
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Continuous Horizontal Event Ticker */}
      <div className="overflow-hidden bg-[#D5B477] text-[#252329] py-2.5 border-y border-[#b9934f]">
        <div className="marquee-track flex w-max items-center gap-8 text-xs font-bold uppercase tracking-wider font-tamil">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#641C32]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>

      {/* Humanized, Fully Clickable Event Details Strip */}
      <div className="bg-white text-[#252329] border-b border-[#E5DDD0]">
        <div className="page-shell">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#E5DDD0]">
            <a
              href="#about"
              onClick={(e) => handleExplore(e, '#about')}
              className="group flex items-start gap-3 py-5 sm:px-4 first:sm:pl-0 transition-colors hover:bg-[#FAF7F0]"
            >
              <Calendar className="mt-1 h-5 w-5 shrink-0 text-[#641C32]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-xs font-bold uppercase text-[#842D49] group-hover:underline">
                  When
                </span>
                <span className="mt-0.5 block font-serif text-base font-bold text-[#252329]">
                  {eventConfig.eventDate}
                </span>
                <span className="mt-0.5 block text-xs text-[#5C555B]">
                  {eventConfig.eventDateNumeric} | {eventConfig.edition}
                </span>
              </div>
            </a>

            <a
              href={mapQueryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 py-5 sm:px-5 transition-colors hover:bg-[#FAF7F0]"
            >
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#641C32]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#842D49] group-hover:underline">
                  <span>Where</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="mt-0.5 block font-serif text-sm sm:text-base font-bold text-[#252329] leading-snug">
                  {eventConfig.venue}
                </span>
              </div>
            </a>

            <a
              href={eventConfig.registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3 py-5 sm:px-5 transition-colors hover:bg-[#FAF7F0]"
            >
              <Ticket className="mt-1 h-5 w-5 shrink-0 text-[#641C32]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#842D49] group-hover:underline">
                  <span>Registration</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </span>
                <span className="mt-0.5 block font-serif text-sm sm:text-base font-bold text-[#641C32] font-tamil">
                  {eventConfig.entryLabel}
                </span>
                <span className="mt-0.5 block text-xs text-[#5C555B] font-tamil">
                  {eventConfig.entryNote}
                </span>
              </div>
            </a>

            <a
              href={`tel:${eventConfig.contactPhone.replace(/\s+/g, '')}`}
              className="group flex items-start gap-3 py-5 sm:px-5 last:lg:pr-0 transition-colors hover:bg-[#FAF7F0]"
            >
              <Phone className="mt-1 h-5 w-5 shrink-0 text-[#641C32]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="block text-xs font-bold uppercase text-[#842D49] group-hover:underline">
                  Enquiries
                </span>
                <span className="mt-0.5 block font-serif text-base font-bold text-[#252329]">
                  {eventConfig.contactPhone}
                </span>
                <span className="mt-0.5 block text-xs text-[#5C555B]">
                  {eventConfig.organizer} | Let&apos;s grow together!
                </span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
