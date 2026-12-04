import { motion } from 'framer-motion';
import { Calendar, MapPin, Phone, Ticket } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';
import { RegistrationButton } from './RegistrationButton';

export function RegistrationCTASection() {
  return (
    <section
      id="register"
      className="bg-[#641C32] py-16 sm:py-24 text-[#FAF7F0] border-t-4 border-[#D5B477]"
    >
      <div className="page-shell">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-4xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-[#D5B477]">
            {eventConfig.organizer} | {eventConfig.edition}
          </p>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7F0]">
            Be Part of Something Inspiring.
          </h2>

          <div aria-hidden="true" className="mx-auto my-5 h-1 w-20 bg-[#D5B477]" />

          <p className="font-tamil text-base sm:text-lg font-bold text-[#D5B477]">
            வளரும் வணிகம்! உயரும் மகளிர்! | Let&apos;s grow together!
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#FAF7F0]/90">
            Join a community of ambitious women who believe in ideas, innovation, and the power of
            entrepreneurship. Your journey towards new connections and opportunities starts here.
          </p>

          <div className="mt-8 flex justify-center">
            <RegistrationButton variant="gold" size="lg" className="min-w-[230px]">
              REGISTER NOW
            </RegistrationButton>
          </div>

          {/* Clean Event Summary Strip */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#FAF7F0]/20 pt-6 text-xs sm:text-sm font-semibold text-[#FAF7F0]/90 font-tamil">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#D5B477]" aria-hidden="true" />
              {eventConfig.eventDate} ({eventConfig.eventDateNumeric})
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#D5B477]" aria-hidden="true" />
              {eventConfig.venue}
            </span>
            <span className="inline-flex items-center gap-2 text-[#D5B477]">
              <Ticket className="h-4 w-4" aria-hidden="true" />
              {eventConfig.entryLabel} (முன்பதிவு கட்டாயம்)
            </span>
            <a
              href={`tel:${eventConfig.contactPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-[#D5B477] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D5B477]" aria-hidden="true" />
              {eventConfig.contactPhone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
