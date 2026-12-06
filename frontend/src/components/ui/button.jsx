import { forwardRef } from 'react';
import { cn } from '../../lib/utils.js';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-[#88BDF2] to-[#BDDDFC] text-[#1D2935] shadow-lg shadow-[#1D2935]/30 hover:from-[#99C8F5] hover:to-[#CFE7FE]',
  secondary:
    'border border-[#6A89A7]/50 bg-[#43576A]/90 text-[#F4F8FD] hover:border-[#88BDF2]/70 hover:bg-[#6A89A7]/40',
  light: 'bg-[#BDDDFC] text-[#1D2935] shadow-sm hover:bg-[#D4EAFE]',
  ghost: 'text-[#BDDDFC] hover:bg-[#6A89A7]/30 hover:text-[#F4F8FD]',
};

const SIZE_CLASSES = {
  sm: 'px-2.5 py-1.5 text-xs rounded-lg',
  md: 'px-4 py-2 text-xs rounded-xl',
  lg: 'px-4 py-3 text-sm rounded-xl',
};

export const Button = forwardRef(
  ({ className, variant = 'secondary', size = 'md', type = 'button', ...props }, ref) => {
    return (
      <button
        ref={ref}
        type={type}
        className={cn(
          'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#88BDF2]/60 disabled:cursor-not-allowed disabled:opacity-45',
          VARIANT_CLASSES[variant],
          SIZE_CLASSES[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';
