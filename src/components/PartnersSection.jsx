import { motion } from 'framer-motion';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { SectionHeader } from './SectionHeader';

export function PartnersSection() {
  const mapQueryUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    eventConfig.venue
  )}`;

  return (
    <section
      id="partners"
      className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24 text-[#252329] border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <SectionHeader
          eyebrow="Our Sponsors & Partners"
          title="The People & Institutions Making It Possible"
          subtitle="Behind every meaningful gathering is a shared commitment to uplifting women entrepreneurs across Kovilpatti and beyond."
          align="center"
          className="mb-12"
        />

        {/* Tier 1: Featured Organizer & Presenter Showcase (THEZAR EVENTS) */}
        <motion.article
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="rounded bg-[#641C32] text-[#FAF7F0] p-6 sm:p-10 lg:p-12 border-2 border-[#D5B477] shadow-lg"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Real Circular Gold & Crimson Thezar Events Crest */}
            <div className="lg:col-span-4 flex justify-center">
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="relative h-40 w-40 sm:h-48 sm:w-48 rounded-full overflow-hidden border-2 border-[#D5B477] shadow-2xl bg-[#2A0B15]"
              >
                <img
                  src="/images/logo-thezar.jpg"
                  alt="Thezar Events official crest logo"
                  className="h-full w-full object-cover scale-[1.06]"
                />
              </motion.div>
            </div>

            {/* Warm Human Presenter Narrative */}
            <div className="lg:col-span-8 text-center lg:text-left">
              <p className="text-xs font-bold uppercase tracking-widest text-[#D5B477]">
                Presented &amp; Organized By
              </p>

              <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#FAF7F0]">
                {eventConfig.organizer}
              </h3>

              <p className="mt-1 font-serif text-base sm:text-lg text-[#D5B477]">
                &ldquo;{eventConfig.organizerTagline}&rdquo;
              </p>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#FAF7F0]/90 max-w-3xl mx-auto lg:mx-0">
                Founded to create welcoming, high-impact platforms where local talent, ambitious
                women entrepreneurs, and community spirit meet. On 13 December 2026 in Kovilpatti,
                Thezar Events brings together the First Edition of Women Entrepreneurs Meetup 2026
                and Cake Competition 2026 for a full day of dialogue, showcase, and celebration.
              </p>

              <div className="mt-6 flex flex-wrap items-center justify-center lg:justify-start gap-4 text-sm">
                <a
                  href={`tel:${eventConfig.contactPhone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 rounded bg-[#D5B477] px-4 py-2 font-bold text-[#252329] hover:bg-[#c9a562] transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Organizer: {eventConfig.contactPhone}</span>
                </a>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F0]/80">
                  First Edition | Kovilpatti
                </span>
              </div>
            </div>
          </div>
        </motion.article>

        {/* Tier 2: Official Venue & Digital Partners (2-Column Editorial Grid) */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Venue Partner: Oscar Institute of Science and Management */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="flex flex-col justify-between rounded bg-white p-6 sm:p-8 border border-[#E5DDD0] shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6DFD3]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#842D49]">
                  Official Venue Partner
                </span>
                <span className="text-xs font-semibold text-[#5C555B]">Kovilpatti Campus</span>
              </div>

              {/* Clean Institutional Crest Banner */}
              <div className="mt-5 flex items-center gap-4 rounded bg-[#FAF7F0] p-5 border border-[#E5DDD0]">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-2 border-[#641C32] bg-white font-serif text-lg font-black text-[#641C32]">
                  OISM
                </div>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#252329] leading-snug">
                    {eventConfig.partners.venuePartner}
                  </h3>
                  <p className="mt-0.5 text-xs font-bold uppercase tracking-wide text-[#641C32]">
                    Kovilpatti, Tamil Nadu
                  </p>
                </div>
              </div>

              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#4A4449]">
                Our generous academic and community host welcoming founders, professionals, and
                guests from across the region. Dedicated halls will support founder networking,
                business consulting tables, and live product showcases throughout the day.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E6DFD3] flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C555B]">
                <MapPin className="h-4 w-4 text-[#641C32]" aria-hidden="true" />
                <span>{eventConfig.venue}</span>
              </span>
              <a
                href={mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-bold uppercase text-[#641C32] hover:underline"
              >
                <span>View Campus Map</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.article>

          {/* Digital Partner: Kaira Technologies (Actual Official Logo) */}
          <motion.article
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.14 }}
            className="flex flex-col justify-between rounded bg-white p-6 sm:p-8 border border-[#E5DDD0] shadow-sm hover:shadow-md transition-shadow"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#E6DFD3]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#842D49]">
                  Official Digital Partner
                </span>
                <span className="text-xs font-semibold text-[#5C555B]">
                  Technology &amp; Outreach
                </span>
              </div>

              {/* Clean Official Kaira Technologies Logo Frame */}
              <div className="mt-5 flex h-28 items-center justify-center overflow-hidden rounded bg-white px-6 border border-[#E5DDD0]">
                <img
                  src="/images/logo-kaira.png"
                  alt="Kaira Technologies official logo"
                  className="h-36 sm:h-40 w-auto max-w-none object-contain"
                />
              </div>

              <h3 className="mt-5 font-serif text-xl sm:text-2xl font-bold text-[#252329]">
                {eventConfig.partners.digitalPartner}
              </h3>

              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A4449]">
                Powering the digital heartbeat of Women Entrepreneurs Meetup 2026, helping
                emerging women-led brands strengthen their online presence, streamline outreach,
                and connect confidently with wider markets.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-[#E6DFD3] flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-bold uppercase text-[#641C32]">
                Digital &amp; Technology Partner
              </span>
              <span className="text-xs text-[#5C555B]">
                Supporting Women Entrepreneurs Online
              </span>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
