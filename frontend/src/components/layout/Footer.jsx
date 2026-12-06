import { Link } from 'react-router-dom';
import { BrandLogo } from '../../modules/branding/BrandLogo.jsx';

export function Footer() {
  return (
    <footer className="border-t border-[#6A89A7]/35 bg-[#2C3A47]/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-[#BDDDFC]/80 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandLogo size="sm" />
          <span>SENT — AI-Powered Email Writing Assistant. Describe it. Refine it. Send it.</span>
        </div>

        <div className="flex items-center gap-5">
          <Link to="/" className="transition hover:text-zinc-200">
            Home
          </Link>
          <Link to="/app/write" className="transition hover:text-zinc-200">
            Workspace
          </Link>
          <Link to="/about" className="transition hover:text-zinc-200">
            About
          </Link>
        </div>
      </div>
    </footer>
  );
}
