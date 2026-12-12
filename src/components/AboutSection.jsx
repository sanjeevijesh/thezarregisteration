import { useState } from 'react';
import { motion } from 'framer-motion';
import { eventConfig } from '../config/eventConfig';
import { EditorialImage } from './EditorialImage';
import { SectionHeader } from './SectionHeader';
import { RegistrationButton } from './RegistrationButton';

const BILINGUAL_QUOTES = {
  ta: {
    heading: 'வளரும் வணிகம்! உயரும் மகளிர்!',
    sub: 'உங்கள் தொழிலை அடுத்த கட்டத்திற்கு எடுத்துச் செல்ல தயாரா? உங்கள் அனுபவங்களைப் பகிருங்கள். புதிய தொடர்புகளை உருவாக்குங்கள். தொழில் வளர்ச்சிக்கான வழிகளை அறிந்து கொள்ளுங்கள்.',
  },
  en: {
    heading: 'Thriving Business! Rising Women!',
    sub: 'Ready to take your business to the next level? Share your experiences, build new connections, and discover practical pathways for growth.',
  },
};

export function AboutSection() {
  const [lang, setLang] = useState('ta');
  const activeQuote = BILINGUAL_QUOTES[lang];

  return (
    <section
      id="about"
      className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24 text-[#252329] border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clean, Minimal Editorial Copy */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionHeader
              eyebrow="About the Event | First Edition"
              title="Empowering Women. Inspiring Enterprises."
              align="left"
            />

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#4A4449]">
              <p className="text-base sm:text-lg font-semibold text-[#252329]">
                Entrepreneurship is more than building a business. It is about creating
                opportunities, transforming ideas into reality, and inspiring the next generation
                of leaders.
              </p>

              <p>
                Presented by <strong>{eventConfig.organizer}</strong> across{' '}
                <strong>Kovilpatti</strong> (13 December 2026 at Oscar Institute of Science and
                Management) and <strong>Tirunelveli</strong> (19 December 2026 at AAR Royal Park),
                the Women&apos;s Entrepreneurship Meet brings together women entrepreneurs,
                professionals, innovators, and aspiring founders under one roof to exchange ideas,
                connect, and grow together.
              </p>
            </div>

            {/* Minimal Bilingual Quote Line */}
            <div className="mt-6 border-l-4 border-[#641C32] pl-4 sm:pl-5 py-1">
              <div className="flex items-center justify-between gap-4 mb-1.5">
                <p className="font-tamil text-base sm:text-lg font-bold text-[#641C32]">
                  {activeQuote.heading}
                </p>
                <div className="flex items-center gap-2 text-xs font-bold shrink-0">
                  <button
                    type="button"
                    onClick={() => setLang('ta')}
                    className={`cursor-pointer font-tamil ${
                      lang === 'ta'
                        ? 'text-[#641C32] underline underline-offset-4'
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
                    className={`cursor-pointer ${
                      lang === 'en'
                        ? 'text-[#641C32] underline underline-offset-4'
                        : 'text-[#5C555B] hover:text-[#252329]'
                    }`}
                  >
                    English
                  </button>
                </div>
              </div>
              <p className="font-tamil text-sm text-[#5C555B] leading-relaxed">
                {activeQuote.sub}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <RegistrationButton variant="gold" size="md">
                Register Now (Free Entry)
              </RegistrationButton>
              <span className="font-tamil text-xs sm:text-sm font-semibold text-[#842D49]">
                Pre-Registration Mandatory | முன்பதிவு கட்டாயம்
              </span>
            </div>
          </div>

          {/* Right Column: Clean Equal-Height Editorial Portrait */}
          <motion.div
            initial={{ y: 12 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, amount: 0.05 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-5 flex"
          >
            <div className="w-full flex flex-col rounded bg-white p-3 border border-[#E6DFD3] shadow-sm">
              <EditorialImage
                src="/images/about-editorial.jpg"
                alt="Two accomplished Indian women founders conversing in an executive lounge"
                fillDesktop
                className="rounded-xs aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[340px]"
                eager
                imgClassName="object-[center_42%] transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
