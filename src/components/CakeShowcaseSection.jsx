import { motion } from 'framer-motion';
import { Award, Calendar, MapPin, Phone, Ticket } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { EditorialImage } from './EditorialImage';
import { RegistrationButton } from './RegistrationButton';
import { SectionHeader } from './SectionHeader';

export function CakeShowcaseSection({ onOpenCakePage }) {
  const cake = eventConfig.cakeShowdown;

  return (
    <section
      id="cake-competition"
      className="bg-[#F1E4E4] py-16 sm:py-20 lg:py-24 text-[#252329] border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <SectionHeader
          eyebrow="Co-Hosted Event | Kovilpatti & Tirunelveli"
          title={cake.title}
          subtitle={cake.tagline}
          align="center"
          className="mb-10"
        />

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="rounded bg-white p-6 sm:p-8 lg:p-10 border border-[#E5DDD0] shadow-md"
        >
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Left Framed Cake Image (Equal Height) */}
            <motion.div
              initial={{ y: 14 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 0.05 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="lg:col-span-5 flex"
            >
              <div className="w-full flex flex-col rounded bg-[#FAF7F0] p-2.5 border border-[#E5DDD0]">
                <EditorialImage
                  src="/images/cake-showcase.jpg"
                  alt="Artisanal celebration cake showcased for Cake Competition 2026 in Kovilpatti and Tirunelveli"
                  fillDesktop
                  className="rounded-xs aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[320px]"
                  imgClassName="transition-transform duration-700 hover:scale-[1.04]"
                />
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.25, duration: 0.45 }}
                  className="mt-3 shrink-0 flex items-center justify-between rounded bg-[#641C32] px-4 py-3 text-[#FAF7F0]"
                >
                  <div>
                    <p className="text-[11px] font-bold uppercase text-[#D5B477]">
                      Registration Fee
                    </p>
                    <p className="font-serif text-2xl font-bold">{cake.fee}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold uppercase text-[#D5B477]">{cake.edition}</p>
                    <p className="text-xs text-[#FAF7F0]/90">Exciting Prizes Await!</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Right Structured Event Details */}
            <div className="lg:col-span-7">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-[#641C32]">
                {cake.subtitle}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A4449]">
                <strong className="text-[#252329]">Exciting Prizes Await!</strong>{' '}
                {cake.description}
              </p>

              {/* Staggered Spring Reveal for Open To Everyone Categories */}
              <div className="mt-6 rounded bg-[#FAF7F0] p-4 sm:p-5 border border-[#E5DDD0]">
                <p className="text-xs font-bold uppercase text-[#842D49] mb-3">
                  Open to Everyone!
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {cake.openTo.map((category, idx) => (
                    <motion.span
                      key={category}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 22,
                        delay: idx * 0.08,
                      }}
                      whileHover={{ y: -2 }}
                      className="inline-flex items-center gap-2 rounded bg-white border border-[#D5B477]/60 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#252329] shadow-xs"
                    >
                      <Award className="h-4 w-4 text-[#641C32]" aria-hidden="true" />
                      {category}
                    </motion.span>
                  ))}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="flex items-start gap-3 rounded bg-[#FAF7F0] p-3.5 border border-[#E5DDD0]">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#641C32]" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase text-[#842D49]">Dates</p>
                    {eventConfig.editions.map((ed) => (
                      <p key={ed.id} className="font-semibold text-[#252329] leading-snug">
                        {ed.date} <span className="text-xs text-[#641C32]">({ed.city})</span>
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded bg-[#FAF7F0] p-3.5 border border-[#E5DDD0]">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#641C32]" aria-hidden="true" />
                  <div className="space-y-1">
                    <p className="text-xs font-bold uppercase text-[#842D49]">Venues</p>
                    {eventConfig.editions.map((ed) => (
                      <p key={ed.id} className="font-semibold text-[#252329] leading-snug">
                        {ed.venue}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded bg-[#FAF7F0] p-3.5 border border-[#E5DDD0]">
                  <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-[#641C32]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#842D49]">Entry Fee</p>
                    <p className="font-semibold text-[#252329]">{cake.fee} (Open to Everyone)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded bg-[#FAF7F0] p-3.5 border border-[#E5DDD0]">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#641C32]" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-bold uppercase text-[#842D49]">
                      Organized by {cake.organizer}
                    </p>
                    <a
                      href={`tel:${cake.phone.replace(/\s+/g, '')}`}
                      className="font-bold text-[#641C32] hover:underline"
                    >
                      {cake.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <RegistrationButton href={cake.registrationUrl} variant="gold" size="md">
                  Register Now &amp; Be Part of the Celebration!
                </RegistrationButton>
                {onOpenCakePage && (
                  <a
                    href="/cakecompetion"
                    onClick={(e) => {
                      e.preventDefault();
                      onOpenCakePage();
                    }}
                    className="inline-flex items-center justify-center rounded-full border-2 border-[#641C32] bg-transparent px-6 py-2.5 text-sm font-bold uppercase tracking-wide text-[#641C32] hover:bg-[#641C32] hover:text-[#FAF7F0] transition-all duration-200 hover:-translate-y-0.5"
                  >
                    View Cake Competition Page
                  </a>
                )}
                <span className="text-xs text-[#5C555B]">Terms &amp; Conditions Apply.</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
