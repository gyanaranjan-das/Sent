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
      <div className="mb-4 grid grid-cols-4 gap-1.5 rounded-xl border border-[#6A89A7]/40 bg-[#2C3A47]/80 p-1 lg:hidden">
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
                  ? 'bg-[#88BDF2] text-[#1D2935]'
                  : 'text-[#BDDDFC]/80 hover:text-[#F4F8FD]'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="truncate">{label.replace(' Email', '')}</span>
            </button>
          );
        })}
      </div>

      <aside className="hidden w-60 shrink-0 flex-col rounded-2xl border border-[#6A89A7]/40 bg-[#6A89A7]/15 p-4 backdrop-blur-sm lg:flex">
        <div className="flex items-center gap-3 border-b border-[#6A89A7]/35 pb-4">
          <BrandLogo size="md" />
          <div>
            <div className="font-display text-sm font-bold tracking-wide text-[#F4F8FD]">
              SENT Studio
            </div>
            <div className="text-[11px] text-[#BDDDFC]/80">MVP v1.0</div>
          </div>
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
                    ? 'border-[#88BDF2]/70 bg-[#88BDF2]/20 text-[#F4F8FD] shadow-sm'
                    : 'border-transparent text-[#BDDDFC]/85 hover:border-[#6A89A7]/40 hover:bg-[#6A89A7]/20 hover:text-[#F4F8FD]'
                )}
              >
                <Icon
                  className={cn(
                    'mt-0.5 h-4 w-4 shrink-0',
                    isActive ? 'text-[#88BDF2]' : 'text-[#BDDDFC]/75'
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

        <div className="mt-4 rounded-xl border border-[#6A89A7]/35 bg-[#2C3A47]/70 p-3 text-[11px] leading-relaxed text-[#BDDDFC]/85">
          All drafts stay in your current browser session. Sending always requires explicit
          confirmation.
        </div>
      </aside>
    </>
  );
}
