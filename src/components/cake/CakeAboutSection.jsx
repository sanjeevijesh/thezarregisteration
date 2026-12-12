import { eventConfig } from '../../config/eventConfig';
import { EditorialImage } from '../EditorialImage';
import { SectionHeader } from '../SectionHeader';
import { RegistrationButton } from '../RegistrationButton';

export function CakeAboutSection({ onNavigateHome }) {
  const cake = eventConfig.cakeShowdown;

  return (
    <section
      id="cake-about"
      className="bg-[#FAF7F0] py-16 sm:py-20 lg:py-24 text-[#252329] border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Clean, Minimal Competition Overview */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <SectionHeader
              eyebrow="About the Competition"
              title="A Celebration of Baking, Creativity & Talent!"
              align="left"
            />

            <div className="mt-6 space-y-4 text-sm sm:text-base leading-relaxed text-[#4A4449]">
              <p className="text-base sm:text-lg font-semibold text-[#252329]">
                {cake.tagline} Exciting Prizes Await. {cake.description}
              </p>

              <p>
                Presented by <strong>{cake.organizer}</strong> across{' '}
                <strong>Kovilpatti</strong> and <strong>Tirunelveli</strong> alongside the{' '}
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
                , the competition welcomes Home Bakers, Professionals, Students, and Baking
                Enthusiasts with a simple entry fee of <strong>{cake.fee}</strong>.
              </p>
            </div>

            <div className="mt-6 border-l-4 border-[#641C32] pl-4 sm:pl-5 py-1 text-sm text-[#252329] space-y-1">
              {eventConfig.editions.map((ed) => (
                <p key={ed.id} className="font-semibold">
                  {ed.city} ({ed.date}): <span className="font-normal text-[#4A4449]">{ed.venue}</span>
                </p>
              ))}
              <p className="pt-0.5 text-[#5C555B]">
                Registration Fee: {cake.fee} | Open to Everyone!
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <RegistrationButton href={cake.registrationUrl} variant="gold" size="md">
                Register Now ({cake.fee})
              </RegistrationButton>
              <span className="text-xs text-[#5C555B]">Terms &amp; Conditions Apply.</span>
            </div>
          </div>

          {/* Right Column: Clean Equal-Height Baker Photograph */}
          <div className="lg:col-span-5 flex">
            <div className="w-full flex flex-col rounded bg-white p-3 border border-[#E6DFD3] shadow-sm">
              <EditorialImage
                src="/images/cake-baker.jpg"
                alt="Indian woman pastry chef decorating a chocolate berry celebration cake"
                fillDesktop
                className="rounded-xs aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[320px]"
                eager
                imgClassName="object-center transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
