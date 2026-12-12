import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  Rocket,
  Building,
  Compass,
  UserCheck,
  Award,
  Layers,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader } from './SectionHeader';

const AUDIENCE_ROLES = [
  {
    id: 'entrepreneurs',
    icon: Briefcase,
    title: 'Women Entrepreneurs',
    subtitle: 'Scaling established ventures with bold vision and strategic resilience.',
    image: '/images/hero-summit.jpg',
    alt: 'Indian women entrepreneurs networking at a summit gathering',
    imgPosition: 'object-center',
    gains: [
      'Exchange practical growth strategies with peer founders',
      'Discover B2B partnerships and supplier collaborations',
      'Showcase your products to engaged decision-makers',
    ],
  },
  {
    id: 'founders',
    icon: Rocket,
    title: 'Startup Founders',
    subtitle: 'Building high-growth products, teams, and category-defining companies.',
    image: '/images/about-editorial.jpg',
    alt: 'Indian startup founders discussing business strategy together',
    imgPosition: 'object-[center_45%]',
    gains: [
      'Access focused business consulting for early-stage scaling',
      'Connect with mentors and digital enablement partners',
      'Test product positioning with real customers and peers',
    ],
  },
  {
    id: 'owners',
    icon: Building,
    title: 'Business Owners',
    subtitle: 'Driving sustainable enterprises, family businesses, and regional commerce.',
    image: '/images/why-attend.jpg',
    alt: 'Indian women business owners in an executive roundtable',
    imgPosition: 'object-[center_78%]',
    gains: [
      'Modernize operations and digital visibility',
      'Build trusted regional alliances across Kovilpatti & Tirunelveli',
      'Learn customer expansion tactics that work locally and globally',
    ],
  },
  {
    id: 'aspiring',
    icon: Compass,
    title: 'Aspiring Entrepreneurs',
    subtitle: 'Ready to transform conviction and early concepts into thriving realities.',
    image: '/images/exp-keynote.jpg',
    alt: 'Indian speaker sharing actionable insights on stage',
    imgPosition: 'object-[center_20%]',
    gains: [
      'Learn directly from founders who started from scratch',
      'Validate your business idea in an encouraging room',
      'Build your first support network before you launch',
    ],
  },
  {
    id: 'professionals',
    icon: UserCheck,
    title: 'Women Professionals',
    subtitle: 'Executives and specialists seeking leadership perspective and peer alliance.',
    image: '/images/exp-boardroom.jpg',
    alt: 'Indian corporate woman leading an executive boardroom discussion',
    imgPosition: 'object-[center_25%]',
    gains: [
      'Strengthen executive leadership and communication confidence',
      'Explore entrepreneurial transitions and side ventures',
      'Network across diverse industries and management tiers',
    ],
  },
  {
    id: 'leaders',
    icon: Award,
    title: 'Industry Leaders',
    subtitle: 'Decision-makers shaping mentorship, ecosystem growth, and market direction.',
    image: '/images/why-attend.jpg',
    alt: 'Indian industry leaders conversing at a boardroom table',
    imgPosition: 'object-[center_78%]',
    gains: [
      'Mentor emerging founders and spark regional innovation',
      'Discover high-potential women-led enterprises',
      'Champion community growth across Tamil Nadu',
    ],
  },
  {
    id: 'creators',
    icon: Layers,
    title: 'Innovators and Creators',
    subtitle: 'Pioneers uniting original craft, technology, and modern entrepreneurship.',
    image: '/images/about-editorial.jpg',
    alt: 'Indian creators and founders exchanging ideas',
    imgPosition: 'object-[center_45%]',
    gains: [
      'Turn creative skills and artisanal craft into scalable brands',
      'Leverage product showcase opportunities at the meetup',
      'Connect with digital partners to grow online reach',
    ],
  },
];

export function WhoShouldAttendSection() {
  const [selectedId, setSelectedId] = useState(AUDIENCE_ROLES[0].id);
  const selected = AUDIENCE_ROLES.find((r) => r.id === selectedId) || AUDIENCE_ROLES[0];
  const SelectedIcon = selected.icon;

  return (
    <section
      id="who-should-attend"
      className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24 text-[#252329] border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <SectionHeader
          eyebrow="Who Should Attend"
          title="Who This Summit Is Built For"
          subtitle="Explore how each participant group benefits from joining the First Edition across Kovilpatti and Tirunelveli."
          align="center"
          className="mb-10"
        />

        {/* Interactive 7-Role Selector Tabs */}
        <div
          role="tablist"
          aria-label="Audience roles"
          className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 mb-10"
        >
          {AUDIENCE_ROLES.map((role) => {
            const Icon = role.icon;
            const isActive = role.id === selectedId;
            return (
              <button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(role.id)}
                className={`relative inline-flex items-center gap-2 rounded px-4 py-2.5 text-xs sm:text-sm font-bold border transition-colors cursor-pointer ${
                  isActive
                    ? 'text-[#FAF7F0] border-[#641C32]'
                    : 'bg-white text-[#252329] border-[#E5DDD0] hover:border-[#D5B477]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="audience-active-pill"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded bg-[#641C32]"
                  />
                )}
                <Icon
                  className={`relative z-10 h-4 w-4 ${
                    isActive ? 'text-[#D5B477]' : 'text-[#641C32]'
                  }`}
                  aria-hidden="true"
                />
                <span className="relative z-10">{role.title}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Role Showcase Stage (Instant smooth transition, zero blank frame) */}
        <div className="rounded bg-white border border-[#E5DDD0] shadow-md overflow-hidden">
          <motion.div
            key={selected.id}
            initial={{ opacity: 0.65, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.26, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-5 h-72 sm:h-80 lg:h-auto lg:min-h-[380px] overflow-hidden bg-[#252329]">
              <motion.img
                src={selected.image}
                alt={selected.alt}
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.55, ease: 'easeOut' }}
                className={`h-full w-full object-cover ${selected.imgPosition}`}
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12">
              <div className="flex items-center gap-3 mb-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#641C32] text-[#D5B477]">
                  <SelectedIcon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-xs font-bold uppercase tracking-wider text-[#842D49]">
                  Participant Profile
                </span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#252329]">
                {selected.title}
              </h3>

              <p className="mt-3 text-base sm:text-lg leading-relaxed text-[#5C555B]">
                {selected.subtitle}
              </p>

              <div className="mt-6 pt-6 border-t border-[#E6DFD3]">
                <p className="text-xs font-bold uppercase tracking-wider text-[#641C32] mb-4">
                  What You Will Gain
                </p>
                <ul className="space-y-3">
                  {selected.gains.map((gain, gIdx) => (
                    <motion.li
                      key={gain}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.25, delay: gIdx * 0.06 }}
                      className="flex items-start gap-3 text-sm sm:text-base font-semibold text-[#252329]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-[#641C32]"
                        aria-hidden="true"
                      />
                      <span>{gain}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
