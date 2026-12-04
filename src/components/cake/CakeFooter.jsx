import { Calendar, ExternalLink, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import {
  formatConfigValue,
  isConfiguredUrl,
  isRealEmail,
  isRealPhone,
} from '../../utils/formatters';

const CAKE_LINKS = [
  { label: 'Home', href: '#cake-home' },
  { label: 'About Cake Competition', href: '#cake-about' },
  { label: 'Participant Categories', href: '#cake-categories' },
  { label: 'Competition Highlights', href: '#cake-highlights' },
  { label: 'Craft Gallery', href: '#cake-gallery' },
  { label: 'Sponsors & Partners', href: '#partners' },
];

export function CakeFooter({ onNavigateHome }) {
  const cake = eventConfig.cakeShowdown;
  const currentYear = new Date().getFullYear();

  const handleScroll = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const hasInstagram = isConfiguredUrl(eventConfig.instagram);
  const hasLinkedin = isConfiguredUrl(eventConfig.linkedin);
  const hasEmail = isRealEmail(eventConfig.contactEmail);
  const hasPhone = isRealPhone(cake.phone);

  return (
    <footer id="cake-contact" className="bg-[#252329] text-[#FAF7F0] border-t-4 border-[#D5B477]">
      <div className="page-shell py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Cake Competition Identity */}
          <div>
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 rounded-full overflow-hidden border border-[#D5B477] bg-[#2A0B15]">
                <img
                  src="/images/logo-thezar.jpg"
                  alt="Thezar Events logo"
                  className="h-full w-full object-cover scale-[1.06]"
                />
              </div>
              <div>
                <h2 className="font-serif text-lg font-bold text-[#FAF7F0]">{cake.title}</h2>
                <p className="text-[11px] font-semibold uppercase text-[#D5B477]">
                  {cake.organizer} | {cake.edition}
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#FAF7F0]/80">
              {cake.subtitle} Open to Home Bakers, Professionals, Students, and Baking Enthusiasts
              in Kovilpatti. Registration Fee: {cake.fee}.
            </p>

            <p className="mt-4 text-sm font-bold text-[#D5B477]">{cake.tagline}</p>
            <p className="mt-1 text-xs text-[#FAF7F0]/70">Terms &amp; Conditions Apply.</p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#D5B477] border-b border-[#FAF7F0]/15 pb-2">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CAKE_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleScroll(e, link.href)}
                    className="text-[#FAF7F0]/80 hover:text-[#D5B477] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-1">
                <a
                  href={cake.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-bold text-[#D5B477] hover:text-[#FAF7F0] transition-colors"
                >
                  <span>Register Now ({cake.fee})</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#FAF7F0]/85 hover:text-[#D5B477] transition-colors"
                >
                  <span>Women Entrepreneurs Meetup 2026</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact & Venue */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#D5B477] border-b border-[#FAF7F0]/15 pb-2">
              Contact Details
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#FAF7F0]/85">
              <li className="flex items-start gap-2.5">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B477]" aria-hidden="true" />
                <span>
                  {cake.date} ({eventConfig.eventDateNumeric}) | Entry Fee: {cake.fee}
                </span>
              </li>

              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B477]" aria-hidden="true" />
                {hasPhone ? (
                  <a
                    href={`tel:${cake.phone.replace(/\s+/g, '')}`}
                    className="font-semibold hover:text-[#D5B477] transition-colors"
                  >
                    {cake.phone}
                  </a>
                ) : (
                  <span>{formatConfigValue(cake.phone)}</span>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B477]" aria-hidden="true" />
                {hasEmail ? (
                  <a
                    href={`mailto:${eventConfig.contactEmail}`}
                    className="hover:text-[#D5B477] transition-colors break-all"
                  >
                    {eventConfig.contactEmail}
                  </a>
                ) : (
                  <span>{formatConfigValue(eventConfig.contactEmail)}</span>
                )}
              </li>

              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D5B477]" aria-hidden="true" />
                <span>{cake.venue}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Partners & Social */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#D5B477] border-b border-[#FAF7F0]/15 pb-2">
              Partners &amp; Social
            </h3>

            <div className="mt-4 space-y-2 text-sm text-[#FAF7F0]/85">
              <p>
                <strong className="text-[#D5B477]">Venue Partner:</strong>{' '}
                {eventConfig.partners.venuePartner}
              </p>
              <p>
                <strong className="text-[#D5B477]">Digital Partner:</strong>{' '}
                {eventConfig.partners.digitalPartner}
              </p>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={hasInstagram ? eventConfig.instagram : '#cake-contact'}
                target={hasInstagram ? '_blank' : undefined}
                rel={hasInstagram ? 'noopener noreferrer' : undefined}
                aria-label="Instagram"
                className="inline-flex items-center gap-2 rounded border border-[#FAF7F0]/25 bg-[#1D1B20] px-3.5 py-2 text-xs font-semibold text-[#FAF7F0]/90 hover:border-[#D5B477] hover:text-[#D5B477] transition-colors"
              >
                <Instagram className="h-4 w-4" aria-hidden="true" />
                <span>{hasInstagram ? 'Instagram' : 'Instagram (Coming Soon)'}</span>
              </a>

              <a
                href={hasLinkedin ? eventConfig.linkedin : '#cake-contact'}
                target={hasLinkedin ? '_blank' : undefined}
                rel={hasLinkedin ? 'noopener noreferrer' : undefined}
                aria-label="LinkedIn"
                className="inline-flex items-center gap-2 rounded border border-[#FAF7F0]/25 bg-[#1D1B20] px-3.5 py-2 text-xs font-semibold text-[#FAF7F0]/90 hover:border-[#D5B477] hover:text-[#D5B477] transition-colors"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>{hasLinkedin ? 'LinkedIn' : 'LinkedIn (Coming Soon)'}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#FAF7F0]/10 bg-[#1D1B20]">
        <div className="page-shell flex flex-col sm:flex-row items-center justify-between gap-3 py-4 text-xs text-[#FAF7F0]/70 text-center sm:text-left">
          <p>
            &copy; {currentYear} {cake.title} | Organized by {cake.organizer}. All rights reserved.
          </p>
          <p className="font-semibold text-[#D5B477]">
            A Celebration of Baking, Creativity &amp; Talent!
          </p>
        </div>
      </div>
    </footer>
  );
}
