import { RefreshCw, Sparkles, Wand2 } from 'lucide-react';
import { cn } from '../../lib/utils.js';
import { BrandLogo } from '../../modules/branding/BrandLogo.jsx';

const NAV_ITEMS = [
  {
    id: 'write',
    label: 'Write Email',
    description: 'Generate from intent',
    icon: Sparkles,
  },
  {
    id: 'improve',
    label: 'Improve Email',
    description: 'Grammar & clarity polish',
    icon: Wand2,
  },
  {
    id: 'rewrite',
    label: 'Rewrite Email',
    description: 'Transform tone & length',
    icon: RefreshCw,
  },
];

export function WorkspaceSidebar({ activeMode, onModeChange }) {
  return (
    <>
      {/* Mobile Mode Switcher */}
      <div className="mb-4 grid grid-cols-3 gap-1.5 rounded-xl border border-[#29364F] bg-[#151D30] p-1 lg:hidden">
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
                  ? 'bg-[#195BDC] text-[#F5F7FC]'
                  : 'text-[#9BA8BD] hover:text-[#F5F7FC]'
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="truncate">{label.replace(' Email', '')}</span>
            </button>
          );
        })}
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col rounded-2xl border border-[#29364F] bg-[#151D30]/85 p-4 lg:flex">
        <div className="flex items-center gap-3 border-b border-[#29364F] pb-4">
          <BrandLogo size="md" />
          <div>
            <div className="font-display text-sm font-bold tracking-wide text-[#F5F7FC]">
              SENT Studio
            </div>
            <div className="text-[11px] text-[#9BA8BD]">MVP v1.0</div>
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
                    ? 'border-[#195BDC] bg-[#195BDC]/15 text-[#F5F7FC] shadow-sm'
                    : 'border-transparent text-[#9BA8BD] hover:border-[#29364F] hover:bg-[#1C2740]/70 hover:text-[#F5F7FC]'
                )}
              >
                <Icon
                  className={cn(
                    'mt-0.5 h-4 w-4 shrink-0',
                    isActive ? 'text-[#5BE2F5]' : 'text-[#9BA8BD]'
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

        <div className="mt-4 rounded-xl border border-[#29364F] bg-[#0B1020]/70 p-3 text-[11px] leading-relaxed text-[#9BA8BD]">
          All drafts stay in your current browser session. Sending always requires explicit
          confirmation.
        </div>
      </aside>
    </>
  );
}
