import { RefreshCw, Sparkles, Users, Wand2 } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import { BrandLogo } from '../../modules/branding/BrandLogo.jsx';

const NAV_ITEMS = [
  { id: 'write', label: 'Write Email', description: 'Generate from intent', icon: Sparkles },
  { id: 'improve', label: 'Improve Email', description: 'Grammar & clarity polish', icon: Wand2 },
  { id: 'rewrite', label: 'Rewrite Email', description: 'Transform tone & length', icon: RefreshCw },
  { id: 'personas', label: 'Personas', description: 'Library, custom & requests', icon: Users },
];

export function WorkspaceSidebar({ activeMode, onModeChange }) {
  return (
    <>
      <div className="mb-4 grid grid-cols-4 gap-1.5 rounded-xl border border-[#262D38]/40 bg-[#0B0E13]/80 p-1 lg:hidden">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const isActive = activeMode === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onModeChange(id)}
              className={cn(
                'flex items-center justify-center gap-1.5 rounded-lg px-2 py-2 text-xs font-semibold transition',
                isActive
                  ? 'bg-[#3B82F6] text-[#FFFFFF]'
                  : 'text-[#94A3B8]/80 hover:text-[#F0F4F8]'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="truncate">{label.replace(' Email', '')}</span>
            </button>
          );
        })}
      </div>

      <aside className="hidden w-60 shrink-0 flex-col rounded-2xl border border-[#262D38]/40 bg-[#262D38]/15 p-4 backdrop-blur-sm lg:flex">
        <div className="flex items-center justify-between border-b border-[#262D38]/35 pb-4">
          <BrandLogo size="md" />
          <span className="rounded-md bg-[#0B0E13] px-2 py-0.5 text-[10px] font-semibold text-[#94A3B8]/85">
            v1.0
          </span>
        </div>

        <nav className="mt-4 flex flex-1 flex-col gap-1.5" aria-label="Workspace modes">
          {NAV_ITEMS.map(({ id, label, description, icon: Icon }) => {
            const isActive = activeMode === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onModeChange(id)}
                className={cn(
                  'flex items-start gap-3 rounded-xl border px-3 py-2.5 text-left transition',
                  isActive
                    ? 'border-[#3B82F6]/70 bg-[#3B82F6]/20 text-[#F0F4F8] shadow-sm'
                    : 'border-transparent text-[#94A3B8]/85 hover:border-[#262D38]/40 hover:bg-[#262D38]/20 hover:text-[#F0F4F8]'
                )}
              >
                <Icon
                  className={cn(
                    'mt-0.5 h-4 w-4 shrink-0',
                    isActive ? 'text-[#3B82F6]' : 'text-[#94A3B8]/75'
                  )}
                />
                <div>
                  <div className="text-xs font-semibold">{label}</div>
                  <div className="text-[11px] opacity-80">{description}</div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="mt-4 rounded-xl border border-[#262D38]/35 bg-[#0B0E13]/70 p-3 text-[11px] leading-relaxed text-[#94A3B8]/85">
          All drafts stay in your current browser session. Sending always requires explicit
          confirmation.
        </div>
      </aside>
    </>
  );
}
