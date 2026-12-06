import { Link } from 'react-router-dom';
import { BrandLogo } from '../../modules/branding/BrandLogo.jsx';

export function Footer() {
  return (
    <footer className="border-t border-[#636B2F]/35 bg-[#31351F]/70">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-[#BAC095]/80 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <BrandLogo size="sm" />
          <span>SENT — AI-Powered Email Writing Assistant. Describe it. Refine it. Send it.</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Link to="/" className="transition hover:text-[#F7F9EE]">
            Home
          </Link>
          <Link to="/app/write" className="transition hover:text-[#F7F9EE]">
            Write
          </Link>
          <Link to="/app/personas" className="transition hover:text-[#F7F9EE]">
            Personas
          </Link>
          <Link to="/topical-map" className="transition hover:text-[#F7F9EE]">
            Topical Map
          </Link>
          <Link to="/ai-info" className="transition hover:text-[#F7F9EE]">
            AI Info
          </Link>
          <Link to="/sitemap" className="transition hover:text-[#F7F9EE]">
            HTML Sitemap
          </Link>
          <a href="/entitymap.json" className="transition hover:text-[#F7F9EE]">
            Entity Map
          </a>
        </div>
      </div>
    </footer>
  );
}
