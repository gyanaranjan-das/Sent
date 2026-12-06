import { forwardRef } from 'react';
import { cn } from '../../lib/utils.js';

const VARIANT_CLASSES = {
  primary:
    'bg-gradient-to-r from-[#195BDC] to-[#1247B5] text-[#F5F7FC] shadow-lg shadow-[#0B1020]/60 hover:from-[#2167EE] hover:to-[#195BDC]',
  secondary:
    'border border-[#29364F] bg-[#151D30] text-[#F5F7FC] hover:border-[#3A4C6E] hover:bg-[#1C2740]',
  light: 'bg-[#F5F7FC] text-[#0B1020] shadow-sm hover:bg-white',
  ghost: 'text-[#9BA8BD] hover:bg-[#1C2740] hover:text-[#F5F7FC]',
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
          'inline-flex items-center justify-center gap-2 font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-violet-500/50 disabled:cursor-not-allowed disabled:opacity-45',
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
