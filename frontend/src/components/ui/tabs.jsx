import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '../../lib/utils.js';

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      className={cn(
        'grid grid-cols-2 gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950/80 p-1',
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
        'flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-[#BAC095]/85 transition-all hover:text-[#F7F9EE] focus:outline-none focus:ring-2 focus:ring-[#D4DE95]/50 data-[state=active]:bg-[#D4DE95] data-[state=active]:text-[#232615] data-[state=active]:shadow-sm',
        className
      )}
      {...props}
    />
  );
}

export const TabsContent = TabsPrimitive.Content;
