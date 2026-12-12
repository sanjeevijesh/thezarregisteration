import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import { SectionHeader } from '../SectionHeader';
import { RegistrationButton } from '../RegistrationButton';

const CAKE_HIGHLIGHTS = [
  {
    id: 'stage',
    num: '01',
    title: 'Showcase Your Talent on Stage',
    summary: 'Bring your creativity to the stage before enthusiastic Kovilpatti & Tirunelveli crowds.',
    detail:
      'Present your handcrafted cake creation in a dedicated showcase arena at Oscar Institute of Science and Management (Kovilpatti) and AAR Royal Park (Tirunelveli). Let your design, flavour artistry, and attention to detail stand out live.',
    outcome: 'Gain visibility for your baking skill in front of fellow creators and guests.',
    image: '/images/cake-showcase.jpg',
    alt: 'Artisanal chocolate drip celebration cake topped with fresh berries',
    imgPosition: 'object-center',
  },
  {
    id: 'prizes',
    num: '02',
    title: 'Exciting Prizes Await!',
    summary: 'Compete for exciting prizes, recognition, and community acclaim.',
    detail:
      'Whether you bake at home, study culinary arts, or work professionally, every participant competes on creativity, taste, and presentation for exciting prizes and celebration honours.',
    outcome: 'Celebrate your culinary achievement on a flagship First Edition stage.',
    image: '/images/cake-baker.jpg',
    alt: 'Indian woman pastry chef piping cream swirls onto a chocolate cake',
    imgPosition: 'object-center',
  },
  {
    id: 'fee',
    num: '03',
    title: 'Accessible ₹100 Open Entry',
    summary: 'Simple registration fee open to Home Bakers, Professionals, Students & Enthusiasts.',
    detail:
      'With an inclusive registration fee of ₹100, Cake Competition 2026 welcomes aspiring young bakers, seasoned professionals, and creative enthusiasts alike to step forward and participate.',
    outcome: 'Register online in seconds and secure your spot for 13 Dec (Kovilpatti) or 19 Dec 2026 (Tirunelveli).',
    image: '/images/cake-3.jpg',
    alt: 'Baker finishing a chocolate mousse drip cake with fresh strawberries and berries',
    imgPosition: 'object-center',
  },
  {
    id: 'community',
    num: '04',
    title: 'Co-Hosted With Women Entrepreneurs Meetup 2026',
    summary: 'Connect with founders, potential buyers, and Kovilpatti & Tirunelveli business leaders.',
    detail:
      'Hosted on the same day and venue as the Women Entrepreneurs Meetup 2026 by Thezar Events, bakers gain a rare chance to network with entrepreneurs, promote custom cake brands, and spark orders.',
    outcome: 'Turn your passion for baking into lasting community connections and orders.',
    image: '/images/cake-1.jpg',
    alt: 'Close-up of rich dark chocolate ganache drip and golden cream piping on cake',
    imgPosition: 'object-center',
  },
];

export function CakeHighlightsSection() {
  const cake = eventConfig.cakeShowdown;
  const [activeIndex, setActiveIndex] = useState(0);
  const current = CAKE_HIGHLIGHTS[activeIndex];

  return (
    <section
      id="cake-highlights"
      className="bg-[#F3EDE0] py-16 sm:py-20 lg:py-24 border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <SectionHeader
          eyebrow="Competition Experience"
          title="What Awaits You at Cake Competition 2026"
          subtitle="Click or tap any highlight below to explore the sweet showdown experience."
          align="center"
          className="mb-12"
        />

        {/* Equal-Height Desktop 2-Col Split + Mobile Inline Accordion */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left Programme Rows */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#D6CEC0]">
            {CAKE_HIGHLIGHTS.map((item, idx) => {
              const isOpen = idx === activeIndex;
              return (
                <div
                  key={item.id}
                  className={`border-b border-[#D6CEC0] transition-colors lg:flex-1 lg:flex lg:flex-col lg:justify-center ${
                    isOpen ? 'bg-white' : 'bg-transparent hover:bg-white/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-4 sm:px-6 py-5 text-left cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-5 min-w-0">
                      <span
                        className={`font-serif text-sm sm:text-base font-bold shrink-0 ${
                          isOpen ? 'text-[#641C32]' : 'text-[#842D49]/70'
                        }`}
                      >
                        {item.num}.
                      </span>
                      <div className="min-w-0">
                        <h3
                          className={`font-serif text-lg sm:text-xl font-bold ${
                            isOpen ? 'text-[#641C32]' : 'text-[#252329]'
                          }`}
                        >
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#5C555B]">{item.summary}</p>
                      </div>
                    </div>

                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#641C32] transition-transform duration-300 lg:hidden ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Mobile Inline Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: 'easeOut' }}
                        className="overflow-hidden lg:hidden"
                      >
                        <div className="px-4 sm:px-6 pb-6 pt-1 space-y-4">
                          <div className="overflow-hidden rounded border border-[#E5DDD0]">
                            <img
                              src={item.image}
                              alt={item.alt}
                              className={`w-full aspect-[16/10] object-cover ${item.imgPosition}`}
                            />
                          </div>
                          <p className="text-sm leading-relaxed text-[#252329]">{item.detail}</p>
                          <p className="text-sm font-semibold text-[#641C32]">{item.outcome}</p>
                          <RegistrationButton
                            href={cake.registrationUrl}
                            variant="gold"
                            size="sm"
                            className="w-full sm:w-auto"
                          >
                            Register Now ({cake.fee})
                          </RegistrationButton>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right Desktop Equal-Height Panel (Zero blank flash) */}
          <div className="hidden lg:flex lg:col-span-5">
            <div className="w-full flex flex-col rounded bg-white p-5 border border-[#E5DDD0] shadow-sm">
              <motion.div
                key={current.id}
                initial={{ opacity: 0.65, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: 'easeOut' }}
                className="flex flex-col h-full"
              >
                <div className="overflow-hidden rounded-xs border border-[#E5DDD0] bg-[#FAF7F0]">
                  <img
                    src={current.image}
                    alt={current.alt}
                    className={`w-full h-60 xl:h-64 object-cover ${current.imgPosition}`}
                  />
                </div>

                <div className="pt-5 flex-1 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-bold uppercase text-[#842D49]">
                      Highlight {current.num}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#252329]">
                      {current.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A4449]">
                      {current.detail}
                    </p>
                  </div>

                  <div>
                    <p className="mt-4 pt-4 border-t border-[#E6DFD3] text-sm font-semibold text-[#641C32]">
                      {current.outcome}
                    </p>

                    <div className="mt-5">
                      <RegistrationButton
                        href={cake.registrationUrl}
                        variant="gold"
                        size="sm"
                      >
                        Register Now ({cake.fee})
                      </RegistrationButton>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
