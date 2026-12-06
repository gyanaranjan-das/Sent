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
        'flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-zinc-400 transition-all hover:text-zinc-200 focus:outline-none focus:ring-2 focus:ring-violet-500/50 data-[state=active]:bg-violet-600 data-[state=active]:text-white data-[state=active]:shadow-md data-[state=active]:shadow-violet-950/50',
        className
      )}
      {...props}
    />
  );
}

export const TabsContent = TabsPrimitive.Content;
