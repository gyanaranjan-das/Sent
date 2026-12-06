import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { BrandLogo } from '../../modules/branding/BrandLogo.jsx';

export function Navbar({ health }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();
  const isLanding = pathname === '/';

  const isOnline = health?.status === 'ok';
  const aiReady = health?.capabilities?.aiConfigured;
  const resendReady = health?.capabilities?.emailDeliveryConfigured;

  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${
      isActive
        ? 'bg-[#1E242E] text-[#F0F4F8]'
        : 'text-[#94A3B8] hover:bg-[#161B22] hover:text-[#F0F4F8]'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-[#262D38] bg-[#0E1116]/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3.5">
          <NavLink to="/" className="flex items-center focus:outline-none" aria-label="SENT home">
            <BrandLogo size="md" />
          </NavLink>
          <div className="hidden h-4 w-px bg-[#262D38] sm:block" />
          <p className="hidden text-xs font-medium text-[#94A3B8] md:block">
            Describe it. Refine it. Send it.
          </p>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 sm:flex" aria-label="Primary navigation">
          {isLanding && (
            <>
              <a
                href="#features"
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F0F4F8]"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F0F4F8]"
              >
                How It Works
              </a>
              <a
                href="#faq"
                className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#F0F4F8]"
              >
                FAQ
              </a>
            </>
          )}
          <NavLink to="/app/write" className={navLinkClass}>
            Workspace
          </NavLink>
          <NavLink to="/app/personas" className={navLinkClass}>
            Personas
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About
          </NavLink>

          <div className="mx-1.5 h-4 w-px bg-[#262D38]" />

          <div
            className="flex items-center gap-2 rounded-full border border-[#262D38] bg-[#161B22] px-3 py-1.5 text-xs text-[#F0F4F8]"
            title={
              isOnline
                ? `API Connected • AI: ${aiReady ? 'Ready' : 'Key Missing'} • Resend: ${resendReady ? 'Ready' : 'Not Configured'}`
                : 'Backend API Disconnected'
            }
          >
            <span
              className={`h-2 w-2 rounded-full ${
                !isOnline ? 'bg-rose-400' : aiReady ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            <span className="font-medium">
              {!isOnline ? 'API Offline' : aiReady ? 'AI Ready' : 'AI Key Needed'}
            </span>
          </div>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          className="rounded-lg border border-[#262D38] bg-[#161B22] p-2 text-[#F0F4F8] sm:hidden"
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#262D38] bg-[#161B22] px-4 py-3 sm:hidden">
          <div className="flex flex-col gap-1.5 text-xs">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 font-medium text-[#F0F4F8] hover:bg-[#1E242E]"
            >
              Home
            </Link>
            <Link
              to="/app/write"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 font-medium text-[#F0F4F8] hover:bg-[#1E242E]"
            >
              Workspace
            </Link>
            <Link
              to="/app/personas"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 font-medium text-[#F0F4F8] hover:bg-[#1E242E]"
            >
              Personas
            </Link>
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 font-medium text-[#F0F4F8] hover:bg-[#1E242E]"
            >
              About
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
