import { forwardRef } from 'react';
import { cn } from '../../lib/utils.js';

const VARIANT_CLASSES = {
  primary: 'bg-[#3B82F6] text-white hover:bg-[#2563EB]',
  secondary:
    'border border-[#262D38] bg-[#161B22] text-[#F0F4F8] hover:border-[#364050] hover:bg-[#1E242E]',
  light: 'bg-[#F0F4F8] text-[#0E1116] hover:bg-white',
  ghost: 'text-[#94A3B8] hover:bg-[#1E242E] hover:text-[#F0F4F8]',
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
          'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/60 disabled:cursor-not-allowed disabled:opacity-45 disabled:active:scale-100',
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
