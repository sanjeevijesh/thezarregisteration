/**
 * Editorial image wrapper that renders images immediately with zero opacity-hiding bugs.
 * When `fillDesktop` is true, on lg+ screens the image fills its flex-1 container via absolute positioning
 * so tall portrait photos match sibling column heights cleanly without stretching the grid row.
 */
export function EditorialImage({
  src,
  alt,
  className = '',
  imgClassName = '',
  eager = false,
  aspectClass = '',
  fillDesktop = false,
}) {
  const hasExplicitPosition = /\b(absolute|fixed|sticky)\b/.test(className);
  const positionClass = hasExplicitPosition ? '' : 'relative';

  return (
    <div className={`${positionClass} overflow-hidden bg-[#252329]/10 ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding={eager ? 'sync' : 'async'}
        className={`h-full w-full object-cover ${
          fillDesktop ? 'lg:absolute lg:inset-0' : ''
        } ${imgClassName}`}
      />
    </div>
  );
}
