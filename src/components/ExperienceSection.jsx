import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { EditorialImage } from './EditorialImage';
import { SectionHeader } from './SectionHeader';

const GALLERY_ITEMS = [
  {
    src: '/images/exp-keynote.jpg',
    alt: 'Indian female entrepreneur speaking confidently on a summit stage',
    caption: 'Keynote Perspectives',
    category: 'On Stage',
    imgPosition: 'object-[center_20%]',
  },
  {
    src: '/images/hero-summit.jpg',
    alt: 'Indian women entrepreneurs networking and exchanging ideas warmly',
    caption: 'Business Networking',
    category: 'Connections',
    imgPosition: 'object-center',
  },
  {
    src: '/images/about-editorial.jpg',
    alt: 'Indian women founders conversing in an executive lounge',
    caption: 'Founder Discussions',
    category: 'Experience Sharing',
    imgPosition: 'object-[center_45%]',
  },
  {
    src: '/images/exp-boardroom.jpg',
    alt: 'Indian businesswoman leading a strategy session in an executive boardroom',
    caption: 'Executive Consulting',
    category: 'Conference Environment',
    imgPosition: 'object-[center_25%]',
  },
  {
    src: '/images/why-attend.jpg',
    alt: 'Indian women business leaders in a boardroom roundtable discussion',
    caption: 'Leadership Roundtables',
    category: 'Group Interactions',
    imgPosition: 'object-[center_82%]',
  },
  {
    src: '/images/cake-showcase.jpg',
    alt: 'Co-hosted Cake Competition celebration highlight across Kovilpatti and Tirunelveli venues',
    caption: 'Co-Hosted Celebration',
    category: 'Cake Competition 2026',
    imgPosition: 'object-center',
  },
];

export function ExperienceSection() {
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((i) => (i + 1) % GALLERY_ITEMS.length);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const activeItem = lightboxIdx !== null ? GALLERY_ITEMS[lightboxIdx] : null;

  return (
    <section
      id="experience"
      className="bg-[#F3EDE0] py-16 sm:py-20 lg:py-24 border-b border-[#E6DFD3]"
    >
      <div className="page-shell">
        <SectionHeader
          eyebrow="Event Experience"
          title="Atmosphere & Event Experience"
          subtitle="Click any moment below to inspect the summit experience in full view."
          align="center"
          className="mb-12"
        />

        {/* Interactive Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.figure
              key={item.caption}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: (idx % 3) * 0.06 }}
              whileHover={{ y: -4 }}
              className="group rounded bg-white p-3 border border-[#E5DDD0] shadow-sm hover:shadow-lg transition-shadow"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="relative block w-full text-left overflow-hidden rounded-xs cursor-pointer"
                aria-label={`View ${item.caption} in lightbox`}
              >
                <EditorialImage
                  src={item.src}
                  alt={item.alt}
                  aspectClass="aspect-[4/3]"
                  imgClassName={`${item.imgPosition} transition-transform duration-700 group-hover:scale-105`}
                />
                <span className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#252329]/75 text-[#FAF7F0] opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </button>

              <figcaption className="pt-3.5 px-1 pb-1 text-center">
                <span className="block text-[11px] font-bold uppercase tracking-wide text-[#842D49]">
                  {item.category}
                </span>
                <span className="mt-0.5 block font-serif text-base font-bold text-[#252329]">
                  {item.caption}
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox Modal */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-[#1D1B20]/90 p-4 sm:p-8 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded bg-white p-3 sm:p-4 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close lightbox"
                className="absolute -top-4 -right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#641C32] text-[#FAF7F0] border-2 border-[#D5B477] shadow-lg hover:bg-[#842D49] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative overflow-hidden rounded-xs bg-[#252329]">
                <img
                  src={activeItem.src}
                  alt={activeItem.alt}
                  className="max-h-[70vh] w-full object-contain mx-auto"
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-2">
                <div>
                  <p className="text-xs font-bold uppercase text-[#842D49]">
                    {activeItem.category}
                  </p>
                  <p className="font-serif text-lg font-bold text-[#252329]">
                    {activeItem.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                    }
                    aria-label="Previous photo"
                    className="flex h-9 w-9 items-center justify-center rounded border border-[#E5DDD0] bg-[#FAF7F0] text-[#252329] hover:border-[#641C32] hover:text-[#641C32] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <span className="text-xs font-bold text-[#5C555B] px-1">
                    {lightboxIdx + 1} / {GALLERY_ITEMS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((i) => (i + 1) % GALLERY_ITEMS.length)}
                    aria-label="Next photo"
                    className="flex h-9 w-9 items-center justify-center rounded border border-[#E5DDD0] bg-[#FAF7F0] text-[#252329] hover:border-[#641C32] hover:text-[#641C32] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
