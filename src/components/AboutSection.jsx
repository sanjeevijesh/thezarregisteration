import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, Ticket, MapPin, Building2 } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { EditorialImage } from './EditorialImage';
import { SectionHeader } from './SectionHeader';

const BILINGUAL_QUOTES = {
  ta: {
    heading: 'வளரும் வணிகம்! உயரும் மகளிர்!',
    question: 'உங்கள் தொழிலை அடுத்த கட்டத்திற்கு எடுத்துச் செல்ல தயாரா?',
    body: 'உங்கள் அனுபவங்களைப் பகிருங்கள். புதிய தொடர்புகளை உருவாக்குங்கள். தொழில் வளர்ச்சிக்கான வழிகளை அறிந்து கொள்ளுங்கள்.',
  },
  en: {
    heading: 'Thriving Business! Rising Women!',
    question: 'Are you ready to take your business to the next level?',
    body: 'Share your experiences. Build new connections. Discover practical pathways for business growth.',
  },
};

export function AboutSection() {
  const [lang, setLang] = useState('ta');
  const activeQuote = BILINGUAL_QUOTES[lang];

  const details = [
    {
      icon: Calendar,
      label: 'Event Date',
      value: `${eventConfig.eventDate} (${eventConfig.eventDateNumeric})`,
    },
    {
      icon: Ticket,
      label: 'Entry & Registration',
      value: `${eventConfig.entryLabel} (Pre-Registration Mandatory)`,
    },
    {
      icon: MapPin,
      label: 'Venue',
      value: eventConfig.venue,
    },
    {
      icon: Building2,
      label: 'Organized By',
      value: `${eventConfig.organizer}: "${eventConfig.organizerTagline}"`,
    },
  ];

  return (
    <section
      id="about"
      className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24 text-[#252329] border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionHeader
              eyebrow="About the Event | First Edition"
              title="Empowering Women. Inspiring Enterprises."
              align="left"
            />

            {/* Humanized Bilingual Invitation Block */}
            <div className="mt-6 border-l-4 border-[#641C32] bg-white px-5 py-4 sm:px-6 sm:py-5 border-y border-r border-y-[#E6DFD3] border-r-[#E6DFD3]">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                <span className="text-xs font-bold uppercase text-[#842D49]">
                  From the Official Invitation
                </span>
                <div className="flex items-center gap-3 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setLang('ta')}
                    className={`cursor-pointer pb-0.5 font-tamil transition-colors ${
                      lang === 'ta'
                        ? 'text-[#641C32] border-b-2 border-[#641C32]'
                        : 'text-[#5C555B] hover:text-[#252329]'
                    }`}
                  >
                    தமிழ்
                  </button>
                  <span className="text-[#D5B477]" aria-hidden="true">
                    |
                  </span>
                  <button
                    type="button"
                    onClick={() => setLang('en')}
                    className={`cursor-pointer pb-0.5 transition-colors ${
                      lang === 'en'
                        ? 'text-[#641C32] border-b-2 border-[#641C32]'
                        : 'text-[#5C555B] hover:text-[#252329]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={lang}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="font-tamil"
                >
                  <p className="text-base sm:text-lg font-bold text-[#641C32]">
                    {activeQuote.heading}
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-semibold text-[#252329]">
                    {activeQuote.question}
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#5C555B]">{activeQuote.body}</p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#4A4449]">
              <p className="font-semibold text-[#252329]">
                Entrepreneurship is more than building a business. It is about creating
                opportunities, transforming ideas into reality, and inspiring the next generation
                of leaders.
              </p>

              <p>
                Presented by <strong>{eventConfig.organizer}</strong> in{' '}
                <strong>Kovilpatti</strong>, the Women&apos;s Entrepreneurship Meet (First Edition)
                brings together passionate women entrepreneurs, professionals, innovators, and
                aspiring business owners under one roof.
              </p>

              <p>
                It is a platform to exchange ideas, build meaningful connections, access business
                consulting, showcase products, and celebrate the power of women-led enterprises.{' '}
                <strong>&ldquo;Let&apos;s grow together!&rdquo;</strong>
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {details.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded bg-white p-4 border border-[#E6DFD3]"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#641C32]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase text-[#842D49]">{label}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#252329] break-words font-tamil">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Equal-Height Editorial Photograph */}
          <motion.div
            initial={{ y: 16 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.65, ease: 'easeOut' }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full flex flex-col rounded bg-white p-3 border border-[#E6DFD3] shadow-md">
              <EditorialImage
                src="/images/about-editorial.jpg"
                alt="Two accomplished Indian women founders conversing in an executive lounge"
                fillDesktop
                className="rounded-xs aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[380px]"
                eager
                imgClassName="object-[center_42%] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pt-3 px-1 pb-1 text-center shrink-0">
                <p className="text-xs font-bold uppercase text-[#641C32]">
                  First Edition | Kovilpatti
                </p>
                <p className="mt-1 text-sm text-[#5C555B]">
                  Share experiences, build connections, and elevate your enterprise.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
