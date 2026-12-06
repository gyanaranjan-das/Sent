import { Sparkles } from 'lucide-react';
import { NavLink } from 'react-router-dom';

export function Navbar({ health }) {
  const isOnline = health?.status === 'ok';
  const aiReady = health?.capabilities?.aiConfigured;
  const resendReady = health?.capabilities?.emailDeliveryConfigured;

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-xs font-medium transition ${
      isActive
        ? 'bg-zinc-800/90 text-zinc-100'
        : 'text-zinc-400 hover:bg-zinc-900 hover:text-zinc-200'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <NavLink
            to="/"
            className="flex items-center gap-1.5 focus:outline-none"
            aria-label="SENT home"
          >
            <img
              src="/sent-s-logo.png"
              alt="S"
              className="h-8 w-8 object-contain drop-shadow-[0_0_10px_rgba(14,165,233,0.35)]"
            />
            <span className="font-display text-xl font-bold tracking-[0.18em] text-zinc-100">
              ENT
            </span>
          </NavLink>
          <div className="hidden h-5 w-px bg-zinc-800 sm:block" />
          <p className="hidden text-xs font-medium tracking-wide text-zinc-400 md:block">
            Describe it. Refine it. Send it.
          </p>
        </div>

        <nav className="flex items-center gap-2" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Workspace
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <div className="mx-1 hidden h-4 w-px bg-zinc-800 sm:block" />

          <div
            className="flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-xs text-zinc-300"
            title={
              isOnline
                ? `API Connected • AI: ${aiReady ? 'Ready' : 'Key Missing'} • Resend: ${resendReady ? 'Ready' : 'Not Configured'}`
                : 'Backend API Disconnected'
            }
          >
            <span
              className={`h-2 w-2 rounded-full ${
                !isOnline
                  ? 'bg-rose-500'
                  : aiReady
                    ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                    : 'bg-amber-400'
              }`}
            />
            <span className="font-medium">
              {!isOnline ? 'API Offline' : aiReady ? 'AI Ready' : 'AI Key Needed'}
            </span>
          </div>

          <span className="hidden items-center gap-1.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-3 py-1.5 text-xs font-medium text-violet-300 lg:inline-flex">
            <Sparkles className="h-3.5 w-3.5" />
            MVP
          </span>
        </nav>
      </div>
    </header>
  );
}
