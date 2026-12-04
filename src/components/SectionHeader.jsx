import { motion } from 'framer-motion';

/**
 * Classic 2015 corporate/conference section heading with a clean solid accent bar.
 */
export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  theme = 'light',
  className = '',
}) {
  const isDark = theme === 'dark';
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55 }}
      className={`${isCentered ? 'mx-auto text-center max-w-3xl' : 'max-w-3xl text-left'} ${className}`}
    >
      {eyebrow && (
        <p
          className={`text-xs font-bold uppercase tracking-wider mb-2 ${
            isDark ? 'text-[#D5B477]' : 'text-[#842D49]'
          }`}
        >
          {eyebrow}
        </p>
      )}

      <h2
        className={`font-serif text-2xl sm:text-3xl lg:text-4xl font-bold leading-snug ${
          isDark ? 'text-[#FAF7F0]' : 'text-[#252329]'
        }`}
      >
        {title}
      </h2>

      {/* Classic 2015 Centered/Left Accent Divider Bar */}
      <div
        aria-hidden="true"
        className={`mt-4 h-1 w-16 bg-[#D5B477] ${isCentered ? 'mx-auto' : ''}`}
      />

      {subtitle && (
        <p
          className={`mt-4 text-sm sm:text-base leading-relaxed ${
            isDark ? 'text-[#FAF7F0]/85' : 'text-[#5C555B]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
