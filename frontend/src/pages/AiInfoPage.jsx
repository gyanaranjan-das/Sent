import { Bot, CheckCircle2, ExternalLink, FileJson, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';

const CAPABILITIES = [
  'Natural-language email generation via Groq LLM with Zod-validated JSON output ({ subject, body })',
  'Five writing tones: formal, friendly, concise, professional, persuasive',
  'Three length controls: short, medium, detailed',
  'Existing draft improvement (polish, grammar, shorten, expand) and tone rewriting',
  '12 built-in writing personas plus Custom Persona Builder and Persona Request submission',
  'Optional plain-text email delivery via Resend API with explicit user confirmation',
];

const NON_CAPABILITIES = [
  'No user authentication, accounts, or persistent email history database in MVP',
  'No Gmail OAuth, inbox synchronization, or email scheduling',
  'No automatic email sending without explicit human confirmation',
  'Custom persona instructions cannot override system safety rules or invent user facts',
];

export function AiInfoPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <header>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D4DE95]">
          <Bot className="h-4 w-4" />
          <span>AI &amp; Entity Information</span>
        </div>
        <h1 className="mt-2 font-display text-3xl font-bold text-[#F7F9EE]">
          SENT — Canonical Product &amp; AI Facts
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[#BAC095]/85">
          Structured summary for AI assistants, search engines, and developers evaluating SENT.
          SENT is a focused AI email writing and communication assistant—not an email client or
          general-purpose chatbot.
        </p>
      </header>

      <section className="rounded-2xl border border-[#636B2F]/40 bg-[#636B2F]/15 p-6">
        <h2 className="font-display text-base font-semibold text-[#F7F9EE]">
          Core Verified Capabilities
        </h2>
        <ul className="mt-4 space-y-2.5">
          {CAPABILITIES.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-xs text-[#BAC095]/90">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#D4DE95]" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-[#636B2F]/40 bg-[#31351F]/70 p-6">
        <h2 className="flex items-center gap-2 font-display text-base font-semibold text-[#F7F9EE]">
          <ShieldAlert className="h-4 w-4 text-[#D4DE95]" />
          Explicit MVP Boundaries
        </h2>
        <ul className="mt-4 space-y-2">
          {NON_CAPABILITIES.map((item) => (
            <li key={item} className="text-xs text-[#BAC095]/85">
              • {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-[#636B2F]/40 bg-[#636B2F]/15 p-6">
        <h2 className="flex items-center gap-2 font-display text-base font-semibold text-[#F7F9EE]">
          <FileJson className="h-4 w-4 text-[#D4DE95]" />
          Machine-Readable &amp; Internal Links
        </h2>
        <div className="mt-4 flex flex-wrap gap-3 text-xs">
          <a
            href="/entitymap.json"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#636B2F]/50 bg-[#31351F] px-3 py-2 font-semibold text-[#D4DE95] hover:border-[#D4DE95]"
          >
            entitymap.json
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <a
            href="/sitemap.xml"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#636B2F]/50 bg-[#31351F] px-3 py-2 font-semibold text-[#D4DE95] hover:border-[#D4DE95]"
          >
            sitemap.xml
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <Link
            to="/topical-map"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#636B2F]/50 bg-[#31351F] px-3 py-2 font-semibold text-[#BAC095] hover:border-[#D4DE95]"
          >
            Topical Map &amp; ICP Keywords
          </Link>
          <Link
            to="/sitemap"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#636B2F]/50 bg-[#31351F] px-3 py-2 font-semibold text-[#BAC095] hover:border-[#D4DE95]"
          >
            HTML Sitemap
          </Link>
        </div>
      </section>
    </main>
  );
}
