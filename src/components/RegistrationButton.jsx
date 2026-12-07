import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { eventConfig } from '../config/eventConfig';

/**
 * Floating, animated royal-gold pill CTA button with a continuous diagonal sheen sweep
 * and tactile hover lift, opening the target registration URL in a new tab.
 */
export function RegistrationButton({
  children = 'Register Now',
  href = eventConfig.registrationUrl,
  variant = 'gold',
  size = 'md',
  className = '',
  showIcon = true,
  float = true,
  onClick,
}) {
  const prefersReducedMotion = useReducedMotion();
  const shouldFloat = float && !prefersReducedMotion;
  const floatAmplitude = size === 'sm' ? -2 : -5;

  const variants = {
    gold: 'bg-gradient-to-b from-[#FFE082] via-[#E6B32E] to-[#B88412] text-[#210C13] font-extrabold border-2 border-[#FFF0B3] royal-gold-glow hover:brightness-105',
    burgundy: 'bg-[#641C32] text-[#FAF7F0] hover:bg-[#7b243f] border border-[#4A1224]',
    ivory: 'bg-[#FAF7F0] text-[#641C32] hover:bg-[#F1E4E4] border border-[#D5B477]',
    outlineLight:
      'bg-transparent text-[#FAF7F0] border-2 border-[#FAF7F0] hover:bg-[#FAF7F0] hover:text-[#641C32]',
  };

  const sizes = {
    sm: 'px-5 py-2 text-xs',
    md: 'px-7 py-3 text-sm',
    lg: 'px-8 sm:px-9 py-3 sm:py-3.5 text-sm sm:text-base',
  };

  return (
    <motion.div
      animate={shouldFloat ? { y: [0, floatAmplitude, 0] } : undefined}
      transition={
        shouldFloat
          ? { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
          : undefined
      }
      className={`inline-flex ${className}`}
    >
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 380, damping: 24 }}
        className={`group relative w-full overflow-hidden inline-flex items-center justify-center gap-2 rounded-full font-bold uppercase tracking-wide transition-all duration-200 cursor-pointer ${variants[variant]} ${sizes[size]}`}
      >
        {/* Continuous ambient specular shimmer sweep */}
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            initial={{ x: '-140%' }}
            animate={{ x: ['-140%', '260%'] }}
            transition={{
              duration: 1.15,
              repeat: Infinity,
              repeatDelay: 2.4,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />
        )}

        {/* Instant hover specular highlight */}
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
    </motion.div>
  );
}
