import { useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { HighlightsSection } from '../components/HighlightsSection';
import { WhyAttendSection } from '../components/WhyAttendSection';
import { WhoShouldAttendSection } from '../components/WhoShouldAttendSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { PartnersSection } from '../components/PartnersSection';
import { CakeShowcaseSection } from '../components/CakeShowcaseSection';
import { RegistrationCTASection } from '../components/RegistrationCTASection';
import { Footer } from '../components/Footer';
import { ROUTES } from '../utils/router';

export function WomenEntrepreneurshipPage({ onNavigate }) {
  useEffect(() => {
    document.title = 'Women Entrepreneurs Meetup 2026 | Kovilpatti & Tirunelveli | Thezar Events';
  }, []);

  const handleOpenCakePage = () => onNavigate(ROUTES.CAKE_COMPETITION);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#252329]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-[#641C32] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-[#FAF7F0]"
      >
        Skip to main content
      </a>

      <Navbar onOpenCakePage={handleOpenCakePage} />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <AboutSection />
        <HighlightsSection />
        <WhyAttendSection />
        <WhoShouldAttendSection />
        <ExperienceSection />
        <PartnersSection />
        <CakeShowcaseSection onOpenCakePage={handleOpenCakePage} />
        <RegistrationCTASection />
      </main>

      <Footer onOpenCakePage={handleOpenCakePage} />
    </div>
  );
}
