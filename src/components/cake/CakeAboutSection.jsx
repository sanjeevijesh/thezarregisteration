import { Award, Building2, Calendar, MapPin, Ticket } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import { EditorialImage } from '../EditorialImage';
import { SectionHeader } from '../SectionHeader';
import { RegistrationButton } from '../RegistrationButton';

export function CakeAboutSection({ onNavigateHome }) {
  const cake = eventConfig.cakeShowdown;

  const details = [
    {
      icon: Calendar,
      label: 'Competition Date',
      value: `${cake.date} (${eventConfig.eventDateNumeric})`,
    },
    {
      icon: Ticket,
      label: 'Registration Fee',
      value: `${cake.fee} (Open to Everyone)`,
    },
    {
      icon: MapPin,
      label: 'Venue',
      value: cake.venue,
    },
    {
      icon: Building2,
      label: 'Organized By',
      value: `${cake.organizer}: "${eventConfig.organizerTagline}"`,
    },
  ];

  return (
    <section
      id="cake-about"
      className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24 text-[#252329] border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Narrative & Logistics */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionHeader
              eyebrow={`About the Competition | ${cake.edition}`}
              title="A Celebration of Baking, Creativity & Talent!"
              align="left"
            />

            <div className="mt-6 border-l-4 border-[#641C32] bg-white px-5 py-4 sm:px-6 sm:py-5 border-y border-r border-y-[#E6DFD3] border-r-[#E6DFD3]">
              <p className="text-xs font-bold uppercase text-[#842D49]">
                {cake.tagline}
              </p>
              <p className="mt-1.5 font-serif text-lg sm:text-xl font-bold text-[#641C32]">
                Exciting Prizes Await!
              </p>
              <p className="mt-1 text-sm sm:text-base text-[#252329]">
                {cake.description}
              </p>
            </div>

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#4A4449]">
              <p>
                Presented by <strong>{cake.organizer}</strong> in <strong>Kovilpatti</strong>,{' '}
                <strong>{cake.title}</strong> invites home bakers, culinary professionals,
                students, and passionate baking enthusiasts to step onto the stage and showcase
                original cake artistry.
              </p>

              <p>
                Co-hosted on the same day alongside the{' '}
                <a
                  href="/"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigateHome();
                  }}
                  className="font-bold text-[#641C32] underline underline-offset-4 hover:text-[#842D49]"
                >
                  Women Entrepreneurs Meetup 2026
                </a>
                , participants get both an exciting baking competition stage and an energetic
                community of founders, families, and guests celebrating culinary craft.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {details.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-start gap-3 rounded bg-white p-4 border border-[#E6DFD3]"
                >
                  <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#641C32]" aria-hidden="true" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase text-[#842D49]">{label}</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#252329] break-words">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <RegistrationButton href={cake.registrationUrl} variant="burgundy" size="md">
                Register Now ({cake.fee})
              </RegistrationButton>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C555B]">
                <Award className="h-4 w-4 text-[#641C32]" aria-hidden="true" />
                Terms &amp; Conditions Apply.
              </span>
            </div>
          </div>

          {/* Right Column: Equal-Height Editorial Baker Photograph */}
          <div className="lg:col-span-5 flex">
            <div className="w-full flex flex-col rounded bg-white p-3 border border-[#E6DFD3] shadow-md">
              <EditorialImage
                src="/images/cake-baker.jpg"
                alt="Indian woman pastry chef decorating a chocolate berry celebration cake"
                fillDesktop
                className="rounded-xs aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[380px]"
                eager
                imgClassName="object-center transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pt-3 px-1 pb-1 text-center shrink-0">
                <p className="text-xs font-bold uppercase text-[#641C32]">
                  {cake.edition} | Kovilpatti
                </p>
                <p className="mt-1 text-sm text-[#5C555B]">
                  Bring your creativity to the stage and compete for exciting prizes!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
