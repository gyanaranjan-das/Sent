import { Sparkles } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { BrandLogo } from '../../modules/branding/BrandLogo.jsx';

export function Navbar({ health }) {
  const isOnline = health?.status === 'ok';
  const aiReady = health?.capabilities?.aiConfigured;
  const resendReady = health?.capabilities?.emailDeliveryConfigured;

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-xs font-medium transition ${
      isActive
        ? 'bg-[#6A89A7]/35 text-[#F4F8FD] ring-1 ring-[#88BDF2]/40'
        : 'text-[#BDDDFC]/80 hover:bg-[#6A89A7]/20 hover:text-[#F4F8FD]'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[#6A89A7]/35 bg-[#384959]/90 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <NavLink to="/" className="flex items-center focus:outline-none" aria-label="SENT home">
            <BrandLogo size="md" />
          </NavLink>
          <div className="hidden h-5 w-px bg-[#6A89A7]/40 sm:block" />
          <p className="hidden text-xs font-medium tracking-wide text-[#BDDDFC]/85 md:block">
            Describe it. Refine it. Send it.
          </p>
        </div>

        <nav className="flex items-center gap-1.5 sm:gap-2" aria-label="Primary navigation">
          <NavLink to="/" end className={navLinkClass}>
            Overview
          </NavLink>
          <NavLink to="/app/write" className={navLinkClass}>
            Workspace
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <div className="mx-1 hidden h-4 w-px bg-[#6A89A7]/40 sm:block" />

          <div
            className="flex items-center gap-2 rounded-full border border-[#6A89A7]/45 bg-[#2C3A47]/80 px-3 py-1.5 text-xs text-[#F4F8FD]"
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

          <span className="hidden items-center gap-1.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-300 lg:inline-flex">
            <Sparkles className="h-3.5 w-3.5" />
            MVP
          </span>
        </nav>
      </div>
    </header>
  );
}
