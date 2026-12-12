import { useEffect } from 'react';
import { CakeNavbar } from '../components/cake/CakeNavbar';
import { CakeHeroSection } from '../components/cake/CakeHeroSection';
import { CakeAboutSection } from '../components/cake/CakeAboutSection';
import { CakeCategoriesSection } from '../components/cake/CakeCategoriesSection';
import { CakeHighlightsSection } from '../components/cake/CakeHighlightsSection';
import { CakeGallerySection } from '../components/cake/CakeGallerySection';
import { PartnersSection } from '../components/PartnersSection';
import { CakeCTASection } from '../components/cake/CakeCTASection';
import { CakeFooter } from '../components/cake/CakeFooter';
import { ROUTES } from '../utils/router';

export function CakeCompetitionPage({ onNavigate }) {
  useEffect(() => {
    document.title = 'Cake Competition 2026 | Kovilpatti & Tirunelveli | Thezar Events';
  }, []);

  const handleNavigateHome = () => onNavigate(ROUTES.HOME);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#252329]">
      <a
        href="#cake-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded focus:bg-[#641C32] focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-widest focus:text-[#FAF7F0]"
      >
        Skip to main content
      </a>

      <CakeNavbar onNavigateHome={handleNavigateHome} />

      <main id="cake-main" className="flex-1">
        <CakeHeroSection heroImage="/images/cake-hero.jpg" />
        <CakeAboutSection onNavigateHome={handleNavigateHome} />
        <CakeCategoriesSection />
        <CakeHighlightsSection />
        <CakeGallerySection />
        <PartnersSection />
        <CakeCTASection />
      </main>

      <CakeFooter onNavigateHome={handleNavigateHome} />
    </div>
  );
}
