import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';

/**
 * Tactile CTA button with royal gold highlight and diagonal specular sheen sweep on hover,
 * redirecting to the target registration URL in a new tab.
 */
export function RegistrationButton({
  children = 'Register Now',
  href = eventConfig.registrationUrl,
  variant = 'gold',
  size = 'md',
  className = '',
  showIcon = true,
  onClick,
}) {
  const variants = {
    gold: 'bg-gradient-to-b from-[#FFE082] via-[#E6B32E] to-[#B88412] text-[#210C13] font-extrabold border-2 border-[#FFF0B3] shadow-[0_6px_22px_rgba(230,179,46,0.45)] hover:shadow-[0_8px_28px_rgba(255,224,130,0.65)] hover:brightness-105',
    burgundy: 'bg-[#641C32] text-[#FAF7F0] hover:bg-[#7b243f] border border-[#4A1224]',
    ivory: 'bg-[#FAF7F0] text-[#641C32] hover:bg-[#F1E4E4] border border-[#D5B477]',
    outlineLight:
      'bg-transparent text-[#FAF7F0] border-2 border-[#FAF7F0] hover:bg-[#FAF7F0] hover:text-[#641C32]',
  };

  const sizes = {
    sm: 'px-4 py-2 text-xs',
    md: 'px-6 py-3 text-sm',
    lg: 'px-7 sm:px-8 py-3 sm:py-3.5 text-sm sm:text-base',
  };

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 380, damping: 24 }}
      className={`group relative overflow-hidden inline-flex items-center justify-center gap-2 rounded font-bold uppercase tracking-wide transition-all duration-200 cursor-pointer ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {/* Specular diagonal sheen on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent transition-all duration-700 group-hover:left-[150%]"
      />
      <span className="relative z-10">{children}</span>
      {showIcon && (
        <ExternalLink
          className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          aria-hidden="true"
        />
      )}
    </motion.a>
  );
}
