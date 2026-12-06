import { forwardRef } from 'react';
import { cn } from '../../lib/utils.js';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-[#D4DE95] to-[#BAC095] text-[#232615] shadow-lg shadow-[#232615]/30 hover:from-[#DCE5A6] hover:to-[#CBD1A8]',
  secondary:
    'border border-[#636B2F]/50 bg-[#4E5526]/90 text-[#F7F9EE] hover:border-[#D4DE95]/70 hover:bg-[#636B2F]/40',
  light: 'bg-[#BAC095] text-[#232615] shadow-sm hover:bg-[#CBD1A8]',
  ghost: 'text-[#BAC095] hover:bg-[#636B2F]/30 hover:text-[#F7F9EE]',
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
          'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-[#D4DE95]/60 disabled:cursor-not-allowed disabled:opacity-45',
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
