import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { EditorialImage } from './EditorialImage';
import { SectionHeader } from './SectionHeader';
import { RegistrationButton } from './RegistrationButton';

const BENEFITS = [
  'Meet inspiring women entrepreneurs.',
  'Expand your professional network.',
  'Gain valuable business insights.',
  'Explore collaborations and partnerships.',
  'Discover new growth opportunities.',
  'Get inspired by successful journeys.',
];

export function WhyAttendSection() {
  return (
    <section
      id="why-attend"
      className="bg-[#641C32] py-16 sm:py-20 lg:py-24 text-[#FAF7F0] overflow-hidden"
    >
      <div className="page-shell">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Framed Photo (Matches exact height of content column on desktop) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, x: -18 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 order-2 lg:order-1 flex"
          >
            <div className="w-full flex flex-col rounded bg-[#4A1224] p-3 border border-[#D5B477]/45 shadow-lg">
              <EditorialImage
                src="/images/why-attend.jpg"
                alt="Indian women business leaders in an executive roundtable discussion"
                fillDesktop
                className="rounded-xs aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[360px]"
                imgClassName="object-[center_78%] transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pt-3 px-1 pb-1 text-center shrink-0">
                <p className="text-xs font-bold uppercase text-[#D5B477]">
                  Let&apos;s Grow Together!
                </p>
                <p className="mt-1 text-sm text-[#FAF7F0]/85">
                  Turning meaningful introductions into lasting business alliances.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Animated Benefits Checklist */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            <SectionHeader
              eyebrow="Why Attend"
              title="Your Next Big Opportunity Starts With a Connection."
              align="left"
              theme="dark"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-tamil mt-5 text-sm sm:text-base text-[#D5B477] font-medium"
            >
              உங்கள் அனுபவங்களைப் பகிருங்கள். புதிய தொடர்புகளை உருவாக்குங்கள். தொழில்
              வளர்ச்சிக்கான வழிகளை அறிந்து கொள்ளுங்கள்.
            </motion.p>

            <ul className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {BENEFITS.map((benefit, idx) => (
                <motion.li
                  key={benefit}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ x: 4, backgroundColor: 'rgba(74, 18, 36, 0.95)' }}
                  className="flex items-center gap-3.5 rounded bg-[#4A1224]/70 border border-[#D5B477]/25 p-4 transition-colors"
                >
                  <motion.span
                    initial={{ scale: 0.6 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 360, damping: 20, delay: idx * 0.07 }}
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#D5B477] text-[#252329]"
                  >
                    <Check className="h-4 w-4 stroke-[2.5]" aria-hidden="true" />
                  </motion.span>
                  <span className="text-sm sm:text-base font-semibold text-[#FAF7F0]">
                    {benefit}
                  </span>
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <RegistrationButton variant="gold" size="md">
                Register Now (Free Entry)
              </RegistrationButton>
              <span className="font-tamil text-xs sm:text-sm font-semibold text-[#D5B477]">
                Pre-Registration Mandatory | முன்பதிவு கட்டாயம்
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
