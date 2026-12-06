import { cn } from '../../lib/utils.js';

const SIZE_MAP = {
  sm: 'h-7 w-7',
  md: 'h-8 w-8',
  lg: 'h-10 w-10',
};

export function BrandLogo({ size = 'md', showName = false, className }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <img
        src="/branding/sent-s-logo.png"
        alt="SENT folded S mark"
        className={cn(
          SIZE_MAP[size] || SIZE_MAP.md,
          'shrink-0 object-contain drop-shadow-[0_0_12px_rgba(14,165,233,0.35)]'
        )}
      />
      {showName && (
        <span className="font-display text-base font-bold tracking-[0.2em] text-zinc-100">
          SENT
        </span>
      )}
    </span>
  );
}
