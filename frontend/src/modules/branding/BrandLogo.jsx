import { cn } from '../../lib/utils.js';

const SIZE_MAP = {
  sm: { img: 'h-6 w-6', text: 'text-sm tracking-[0.14em]' },
  md: { img: 'h-7 w-7', text: 'text-base tracking-[0.16em]' },
  lg: { img: 'h-9 w-9', text: 'text-xl tracking-[0.18em]' },
};

export function BrandLogo({ size = 'md', showWordmark = true, className }) {
  const dims = SIZE_MAP[size] || SIZE_MAP.md;

  return (
    <span className={cn('group inline-flex items-center gap-1 select-none', className)}>
      <img
        src="/branding/sent-s-logo.png"
        alt="SENT folded S mark"
        className={cn(
          dims.img,
          'shrink-0 object-contain transition-transform duration-200 ease-out group-hover:scale-105'
        )}
      />
      {showWordmark && (
        <span
          className={cn(
            dims.text,
            'font-display font-extrabold text-[#F0F4F8] transition-colors duration-200'
          )}
        >
          <span className="text-[#60A5FA]">E</span>NT
        </span>
      )}
    </span>
  );
}
