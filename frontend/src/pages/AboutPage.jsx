import { ArrowLeft, Mail, ShieldCheck, Sparkles, Wand2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Intent-Driven Generation',
    description:
      'Turn brief natural-language descriptions into structured emails with subject lines, greetings, and clear sign-offs.',
  },
  {
    icon: Wand2,
    title: 'Tone & Clarity Refinement',
    description:
      'Switch between Formal, Friendly, Concise, Professional, and Persuasive tones, or polish grammar and readability.',
  },
  {
    icon: Mail,
    title: 'Explicit Delivery via Resend',
    description:
      'Edit every word in the interactive workspace, copy to your clipboard, or explicitly confirm delivery via Resend.',
  },
  {
    icon: ShieldCheck,
    title: 'Privacy & Security First',
    description:
      'API credentials stay strictly on the Express backend with rate limiting, input validation, and plain-text output.',
  },
];

export function AboutPage() {
  return (
    <main className="relative mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <Link
        to="/"
        className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-zinc-100"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Back to Workspace
      </Link>

      <div className="mt-6 space-y-3">
        <h1 className="font-display text-3xl font-bold tracking-tight text-zinc-50">
          About SENT
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
          SENT is a focused AI-powered email writing and communication assistant built to help
          you move from rough intent to clear, professional communication in seconds.
        </p>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5 shadow-lg"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300">
              <Icon className="h-4 w-4" />
            </div>
            <h2 className="mt-3 font-display text-sm font-semibold text-zinc-100">{title}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{description}</p>
          </div>
        ))}
      </div>
    </main>
  );
}
