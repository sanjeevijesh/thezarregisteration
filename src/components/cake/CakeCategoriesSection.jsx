import { motion } from 'framer-motion';
import { Award, ChefHat, GraduationCap, Heart, Home } from 'lucide-react';
import { eventConfig } from '../../config/eventConfig';
import { SectionHeader } from '../SectionHeader';
import { RegistrationButton } from '../RegistrationButton';

const CATEGORIES = [
  {
    icon: Home,
    title: 'Home Bakers',
    description:
      'Passionate home-kitchen bakers ready to present signature recipes, handcrafted decoration, and original flavour combinations on a public stage.',
  },
  {
    icon: ChefHat,
    title: 'Professionals',
    description:
      'Bakery owners, pastry chefs, and experienced culinary artists bringing polished technique, structural finesse, and presentation craft.',
  },
  {
    icon: GraduationCap,
    title: 'Students',
    description:
      'College, culinary, and hospitality students eager to test their skills, gain stage confidence, and showcase fresh ideas before an encouraging crowd.',
  },
  {
    icon: Heart,
    title: 'Baking Enthusiasts',
    description:
      'Dedicated hobbyists and dessert creators who love baking for family and friends and want to experience the thrill of a friendly sweet showdown.',
  },
];

export function CakeCategoriesSection() {
  const cake = eventConfig.cakeShowdown;

  return (
    <section
      id="cake-categories"
      className="bg-[#641C32] py-16 sm:py-20 lg:py-24 text-[#FAF7F0]"
    >
      <div className="page-shell">
        <SectionHeader
          eyebrow="Open to Everyone!"
          title="Who Can Participate?"
          subtitle={`Cake Competition 2026 welcomes bakers at every stage of their journey. Registration Fee: ${cake.fee}.`}
          align="center"
          theme="dark"
          className="mb-12"
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map(({ icon: Icon, title, description }, idx) => (
            <motion.article
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              whileHover={{ y: -4 }}
              className="flex flex-col justify-between rounded bg-[#4A1224] p-7 border border-[#D5B477]/35 shadow-sm hover:border-[#D5B477] transition-all"
            >
              <div>
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#D5B477] text-[#252329]">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>

                <h3 className="font-serif text-xl font-bold text-[#FAF7F0]">{title}</h3>

                <p className="mt-3 text-sm leading-relaxed text-[#FAF7F0]/85">{description}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#FAF7F0]/15 flex items-center gap-2 text-xs font-bold uppercase text-[#D5B477]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Entry Fee: {cake.fee}</span>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-10 text-center">
          <RegistrationButton href={cake.registrationUrl} variant="gold" size="lg">
            Register Now &amp; Be Part of the Celebration!
          </RegistrationButton>
        </div>
      </div>
    </section>
  );
}
