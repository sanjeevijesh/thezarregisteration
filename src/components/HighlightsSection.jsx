import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { SectionHeader } from './SectionHeader';
import { RegistrationButton } from './RegistrationButton';

const HIGHLIGHTS = [
  {
    id: 'growth',
    num: '01',
    title: 'Business Growth Strategies',
    summary: 'Practical pathways to take your business to the next level.',
    detail:
      'Explore actionable frameworks for scaling revenue, expanding into new regional and digital markets, strengthening customer retention, and building resilient operations for women-led ventures.',
    outcome: 'Walk away with clear growth priorities tailored to your venture stage.',
    image: '/images/exp-boardroom.jpg',
    alt: 'Indian businesswoman leading a strategy session in an executive boardroom',
    imgPosition: 'object-[center_25%]',
  },
  {
    id: 'networking',
    num: '02',
    title: 'Networking & Experience Sharing',
    summary: 'Connect with ambitious women and share real founder stories.',
    detail:
      'Engage face-to-face with fellow entrepreneurs, professionals, and decision-makers. Share lessons learned, exchange honest stories, and build lasting, high-trust business relationships.',
    outcome: 'Turn introductions into ongoing collaborations, referrals, and peer support.',
    image: '/images/hero-summit.jpg',
    alt: 'Indian women entrepreneurs networking warmly in a conference atrium',
    imgPosition: 'object-center',
  },
  {
    id: 'consulting',
    num: '03',
    title: 'Business Consulting',
    summary: 'Focused guidance to overcome real operational challenges.',
    detail:
      'Receive structured business consulting perspectives on pricing, brand positioning, digital outreach, and day-to-day workflows so you can solve immediate bottlenecks with confidence.',
    outcome: 'Clarify strategic roadblocks directly with experienced mentors and advisors.',
    image: '/images/why-attend.jpg',
    alt: 'Indian women leaders engaged in an executive roundtable discussion',
    imgPosition: 'object-[center_82%]',
  },
  {
    id: 'showcase',
    num: '04',
    title: 'Product Showcase Opportunities',
    summary: 'Present your products and craft directly to an engaged room.',
    detail:
      'Put your brand in front of peers, buyers, collaborators, and community leaders. Showcase what you build, gather direct customer feedback, and open new local and B2B channels.',
    outcome: 'Increase brand visibility and spark immediate partnership conversations.',
    image: '/images/about-editorial.jpg',
    alt: 'Indian women founders discussing product ideas and business plans',
    imgPosition: 'object-[center_45%]',
  },
  {
    id: 'conversations',
    num: '05',
    title: 'Inspiring Conversations',
    summary: 'Learn from experienced entrepreneurs and industry leaders.',
    detail:
      'Listen to candid, grounded insights from accomplished women who have navigated funding, family enterprise transitions, leadership growth, and changing markets.',
    outcome: 'Draw practical inspiration from journeys built right here in Tamil Nadu and beyond.',
    image: '/images/exp-keynote.jpg',
    alt: 'Indian female entrepreneur speaking on stage at a business summit',
    imgPosition: 'object-[center_20%]',
  },
  {
    id: 'empowerment',
    num: '06',
    title: 'Women Empowerment',
    summary: 'Celebrate achievements and inspire the next generation.',
    detail:
      'Rooted in the motto "வளரும் வணிகம்! உயரும் மகளிர்!", this gathering celebrates every milestone built by women and encourages emerging founders to step forward boldly.',
    outcome: 'Become part of a supportive community committed to "Let\'s grow together!"',
    image: '/images/hero-summit.jpg',
    alt: 'Accomplished Indian women leaders smiling together at the summit',
    imgPosition: 'object-center',
  },
];

export function HighlightsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = HIGHLIGHTS[activeIndex];

  return (
    <section
      id="highlights"
      className="bg-[#F3EDE0] py-16 sm:py-20 lg:py-24 border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <SectionHeader
          eyebrow="What's Waiting for You?"
          title="Summit Programme & Highlights"
          subtitle="Tap or click any topic below to read what you will experience at the meetup."
          align="center"
          className="mb-12"
        />

        {/* Editorial Programme Layout: Equal-Height Desktop 2-Col Split + Mobile Native Accordion */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          {/* Left: Clean Editorial Programme Rows (Stretches evenly to match right panel height) */}
          <div className="lg:col-span-7 flex flex-col border-t border-[#D6CEC0]">
            {HIGHLIGHTS.map((item, idx) => {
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

                  {/* Inline Expandable Details (Mobile & Tablet < lg, or visible inline below title) */}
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
                          <p className="text-sm leading-relaxed text-[#252329] font-tamil">
                            {item.detail}
                          </p>
                          <p className="text-sm font-semibold text-[#641C32]">{item.outcome}</p>
                          <RegistrationButton variant="burgundy" size="sm" className="w-full sm:w-auto">
                            Register Now
                          </RegistrationButton>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Right (Desktop lg+): Equal-Height Clean Editorial Feature Panel */}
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
                      Session {current.num}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-bold text-[#252329]">
                      {current.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A4449] font-tamil">
                      {current.detail}
                    </p>
                  </div>

                  <div>
                    <p className="mt-4 pt-4 border-t border-[#E6DFD3] text-sm font-semibold text-[#641C32]">
                      {current.outcome}
                    </p>

                    <div className="mt-5">
                      <RegistrationButton variant="burgundy" size="sm">
                        Register Now (Free Entry)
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
