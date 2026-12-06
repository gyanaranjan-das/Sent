import { ArrowRight, Layers, Network, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ICP_KEYWORD_RESEARCH,
  INFO_GAIN_STACK,
  TOPICAL_PILLARS,
} from '../data/seoArchitecture.js';

export function TopicalMapPage() {
  return (
    <main className="mx-auto max-w-6xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <header>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#88BDF2]">
          <Network className="h-4 w-4" />
          <span>Semantic SEO &amp; Product Architecture</span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F4F8FD]">
          Topical Map, Info Gain Stacking &amp; ICP Keyword Research
        </h1>
        <p className="mt-2 max-w-3xl text-sm text-[#BDDDFC]/85">
          How SENT organizes its core email-writing capabilities into connected topic hubs,
          differentiated product value, and Ideal Customer Profile (ICP) search intents.
        </p>
      </header>

      {/* 1. Topical Map */}
      <section className="space-y-4">
        <h2 className="font-display text-xl font-bold text-[#F4F8FD]">
          1. Topical Pillar &amp; Cluster Map
        </h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {TOPICAL_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="flex flex-col rounded-2xl border border-[#6A89A7]/40 bg-[#6A89A7]/15 p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-base font-semibold text-[#F4F8FD]">
                    {pillar.pillar}
                  </h3>
                  <p className="mt-1 text-xs text-[#BDDDFC]/80">{pillar.summary}</p>
                </div>
                <Link
                  to={pillar.hubRoute}
                  className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#88BDF2] px-2.5 py-1 text-[11px] font-semibold text-[#1D2935] hover:bg-[#BDDDFC]"
                >
                  Open Hub
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              <ul className="mt-4 space-y-2 border-t border-[#6A89A7]/30 pt-3">
                {pillar.clusters.map((cluster) => (
                  <li
                    key={cluster.topic}
                    className="flex items-center justify-between gap-2 text-xs"
                  >
                    <Link
                      to={cluster.target}
                      className="font-medium text-[#BDDDFC] hover:text-[#F4F8FD] hover:underline"
                    >
                      {cluster.topic}
                    </Link>
                    <span className="rounded bg-[#2C3A47] px-2 py-0.5 text-[10px] text-[#88BDF2]">
                      {cluster.intent}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Info Gain Stacking */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-[#88BDF2]" />
          <h2 className="font-display text-xl font-bold text-[#F4F8FD]">
            2. Information Gain Stacking
          </h2>
        </div>
        <p className="text-xs text-[#BDDDFC]/80">
          Architectural differentiators that give SENT measurable utility beyond generic chat
          prompts:
        </p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {INFO_GAIN_STACK.map((item) => (
            <div
              key={item.layer}
              className="rounded-2xl border border-[#6A89A7]/40 bg-[#2C3A47]/70 p-4"
            >
              <div className="text-xs font-bold text-[#88BDF2]">{item.layer}</div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#BDDDFC]/90">{item.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. ICP Keyword Research */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Target className="h-5 w-5 text-[#88BDF2]" />
          <h2 className="font-display text-xl font-bold text-[#F4F8FD]">
            3. ICP Keyword Research Matrix
          </h2>
        </div>
        <div className="overflow-x-auto rounded-2xl border border-[#6A89A7]/40 bg-[#6A89A7]/15">
          <table className="w-full min-w-[680px] text-left text-xs">
            <thead className="border-b border-[#6A89A7]/35 bg-[#2C3A47]/80 text-[11px] uppercase tracking-wider text-[#BDDDFC]">
              <tr>
                <th className="px-4 py-3">ICP Segment</th>
                <th className="px-4 py-3">Core Pain Point</th>
                <th className="px-4 py-3">Primary Keywords</th>
                <th className="px-4 py-3">Secondary Modifiers</th>
                <th className="px-4 py-3">Target Hub</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#6A89A7]/25">
              {ICP_KEYWORD_RESEARCH.map((row) => (
                <tr key={row.icp} className="hover:bg-[#6A89A7]/15">
                  <td className="px-4 py-3 font-semibold text-[#F4F8FD]">{row.icp}</td>
                  <td className="px-4 py-3 text-[#BDDDFC]/85">{row.painPoint}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1">
                      {row.primaryKeywords.map((kw) => (
                        <span
                          key={kw}
                          className="rounded bg-[#2C3A47] px-2 py-0.5 text-[11px] text-[#88BDF2]"
                        >
                          {kw}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#BDDDFC]/80">
                    {row.secondaryKeywords.join(', ')}
                  </td>
                  <td className="px-4 py-3">
                    <Link
                      to={row.recommendedRoute}
                      className="font-semibold text-[#88BDF2] hover:underline"
                    >
                      {row.recommendedRoute}
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
