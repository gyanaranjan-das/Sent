import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils.js';

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      className={cn(
        'grid grid-cols-2 gap-1.5 rounded-xl border border-[#262D38] bg-[#0B0E13] p-1',
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#94A3B8] transition-colors hover:text-[#F0F4F8] focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/50 data-[state=active]:bg-[#3B82F6] data-[state=active]:text-white',
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content className={cn('animate-fade-in', className)} {...props} />
  );
}
