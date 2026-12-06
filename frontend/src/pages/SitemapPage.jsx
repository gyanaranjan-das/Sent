import { ArrowRight, ExternalLink, Map } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SITEMAP_GROUPS } from '../data/seoArchitecture.js';

export function SitemapPage() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-wider text-[#3B82F6]">
        <Map className="h-4 w-4" />
        <span>HTML Sitemap</span>
      </div>
      <h1 className="mt-2 font-display text-3xl font-bold text-[#F0F4F8]">
        SENT Site Directory
      </h1>
      <p className="mt-2 max-w-2xl text-sm text-[#94A3B8]/85">
        Complete human-navigable index of SENT workspace tools, topical architecture, AI
        information, and machine-readable entity maps.
      </p>

      <div className="mt-8 space-y-6">
        {SITEMAP_GROUPS.map((group) => (
          <section
            key={group.title}
            className="rounded-2xl border border-[#262D38]/40 bg-[#262D38]/15 p-6"
          >
            <h2 className="font-display text-base font-semibold text-[#F0F4F8]">{group.title}</h2>
            <ul className="mt-4 divide-y divide-[#262D38]/25">
              {group.links.map((item) => (
                <li
                  key={item.path}
                  className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center"
                >
                  <div>
                    {item.external ? (
                      <a
                        href={item.path}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#94A3B8]"
                      >
                        {item.label}
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ) : (
                      <Link
                        to={item.path}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#3B82F6] hover:text-[#94A3B8]"
                      >
                        {item.label}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    )}
                    <p className="mt-0.5 text-xs text-[#94A3B8]/80">{item.description}</p>
                  </div>
                  <code className="self-start rounded-md bg-[#0B0E13] px-2 py-1 text-[11px] text-[#94A3B8] sm:self-center">
                    {item.path}
                  </code>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </main>
  );
}
