import { cn } from '../../lib/utils.js';

const SIZE_MAP = {
  sm: { img: 'h-6 w-6', text: 'text-sm tracking-[0.14em]' },
  md: { img: 'h-8 w-8', text: 'text-lg tracking-[0.16em]' },
  lg: { img: 'h-10 w-10', text: 'text-2xl tracking-[0.18em]' },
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
          'animate-sent-float shrink-0 object-contain drop-shadow-[0_0_12px_rgba(212,222,149,0.45)] transition-transform duration-300 ease-out group-hover:scale-110 group-hover:-rotate-3'
        )}
      />
      {showWordmark && (
        <span
          className={cn(
            dims.text,
            'font-display font-extrabold text-[#F7F9EE] transition-all duration-300 group-hover:tracking-[0.2em]'
          )}
        >
          <span className="text-[#D4DE95] transition-colors duration-300 group-hover:text-[#BAC095]">
            E
          </span>
          NT
        </span>
      )}
    </span>
  );
}
