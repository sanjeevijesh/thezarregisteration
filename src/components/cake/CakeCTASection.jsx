import { motion } from 'framer-motion';
import { Calendar, MapPin, Phone, Ticket } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import { RegistrationButton } from '../RegistrationButton';

export function CakeCTASection() {
  const cake = eventConfig.cakeShowdown;

  return (
    <section
      id="cake-register"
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
            {cake.organizer} | {cake.edition} | Kovilpatti
          </p>

          <h2 className="mt-3 font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#FAF7F0]">
            Bring Your Creativity to the Stage!
          </h2>

          <div aria-hidden="true" className="mx-auto my-5 h-1 w-20 bg-[#D5B477]" />

          <p className="text-base sm:text-lg font-bold text-[#D5B477]">
            EXCITING PRIZES AWAIT! | REGISTRATION FEE: {cake.fee}
          </p>

          <p className="mx-auto mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[#FAF7F0]/90">
            Open to Home Bakers, Professionals, Students, and Baking Enthusiasts. Register now
            and be part of Kovilpatti&apos;s sweet celebration!
          </p>

          <div className="mt-8 flex justify-center">
            <RegistrationButton
              href={cake.registrationUrl}
              variant="gold"
              size="lg"
              className="min-w-[240px]"
            >
              REGISTER NOW &amp; BE PART OF THE CELEBRATION!
            </RegistrationButton>
          </div>

          <p className="mt-4 text-xs text-[#FAF7F0]/75">Terms &amp; Conditions Apply.</p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-[#FAF7F0]/20 pt-6 text-xs sm:text-sm font-semibold text-[#FAF7F0]/90">
            <span className="inline-flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#D5B477]" aria-hidden="true" />
              {cake.date} ({eventConfig.eventDateNumeric})
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="h-4 w-4 text-[#D5B477]" aria-hidden="true" />
              {cake.venue}
            </span>
            <span className="inline-flex items-center gap-2 text-[#D5B477]">
              <Ticket className="h-4 w-4" aria-hidden="true" />
              Registration Fee: {cake.fee}
            </span>
            <a
              href={`tel:${cake.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 hover:text-[#D5B477] transition-colors"
            >
              <Phone className="h-4 w-4 text-[#D5B477]" aria-hidden="true" />
              {cake.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
