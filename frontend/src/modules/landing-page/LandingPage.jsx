import {
  ArrowRight,
  CheckCircle2,
  Copy,
  Mail,
  Sliders,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button.jsx';
import { BrandLogo } from '../branding/BrandLogo.jsx';

const PREVIEW_TONES = {
  professional: {
    label: 'Professional',
    subject: 'Frontend Engineering Internship Inquiry',
    body: 'Dear Hiring Team,\n\nI am writing to express my interest in a Frontend Engineering internship with your team. I have built responsive React and TypeScript interfaces and would welcome the opportunity to contribute.\n\nBest regards,\n[Your Name]',
  },
  concise: {
    label: 'Concise',
    subject: 'Frontend Internship Application',
    body: 'Hi Hiring Team,\n\nI am interested in a Frontend Engineering internship. I specialize in React, JavaScript, and modern CSS and would love to connect.\n\nBest,\n[Your Name]',
  },
  friendly: {
    label: 'Friendly',
    subject: 'Excited to apply for a Frontend Internship!',
    body: 'Hi there,\n\nI hope your week is going well! I am a huge fan of your engineering work and would love to be considered for a Frontend Internship on your team.\n\nWarmly,\n[Your Name]',
  },
};

const FEATURES = [
  {
    icon: Sparkles,
    title: 'Natural-Language Generation',
    description:
      'Describe what you need in plain English and get a complete subject, greeting, body, and sign-off.',
  },
  {
    icon: Sliders,
    title: 'Tone & Length Control',
    description:
      'Switch between Formal, Friendly, Concise, Professional, and Persuasive styles with Short, Medium, or Detailed length.',
  },
  {
    icon: Wand2,
    title: 'Grammar & Draft Refinement',
    description:
      'Paste rough drafts to fix grammar, remove repetition, shorten, expand, or transform tone without losing intent.',
  },
  {
    icon: Copy,
    title: 'Edit, Copy & Optional Send',
    description:
      'Fine-tune every word in the interactive editor, copy with one click, or explicitly send via Resend.',
  },
];

const STEPS = [
  { step: '01', title: 'Describe', text: 'Enter your intent or paste an existing draft.' },
  { step: '02', title: 'Generate', text: 'Choose tone and length; AI structures the email.' },
  { step: '03', title: 'Refine', text: 'Fix grammar, shorten, expand, or rewrite.' },
  { step: '04', title: 'Edit & Send', text: 'Review, copy to clipboard, or send via Resend.' },
];

const FAQS = [
  {
    q: 'Is SENT a full email client or inbox?',
    a: 'No. SENT is a focused AI writing and communication assistant designed to help you compose, refine, copy, or send emails faster.',
  },
  {
    q: 'Will SENT ever send an email automatically?',
    a: 'Never. Email delivery via Resend always requires your explicit review and confirmation.',
  },
  {
    q: 'Are my drafts or API keys stored in a database?',
    a: 'No. The MVP is stateless with no database, and all API credentials remain strictly on the backend.',
  },
];

export function LandingPage() {
  const [previewTone, setPreviewTone] = useState('professional');
  const activePreview = PREVIEW_TONES[previewTone];

  return (
    <main className="relative">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-500/25 bg-sky-500/10 px-3.5 py-1.5 text-xs font-medium text-sky-300">
              <BrandLogo size="sm" className="h-4 w-4" />
              <span>AI-Powered Email Writing Assistant</span>
            </div>

            <h1 className="mt-5 font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl">
              Describe it. Refine it.{' '}
              <span className="bg-gradient-to-r from-sky-400 to-blue-500 bg-clip-text text-transparent">
                Send it.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400">
              Transform short natural-language descriptions or rough drafts into clear,
              grammatically accurate, professionally structured emails in seconds.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link to="/workspace">
                <Button variant="primary" size="lg">
                  Open Writing Workspace
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="secondary" size="lg">
                  See How It Works
                </Button>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-5 text-xs text-zinc-400">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />5 Writing Tones
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
                Grammar &amp; Clarity Polish
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5 text-sky-400" />
                One-Click Copy &amp; Resend
              </span>
            </div>
          </div>

          {/* Interactive Product Preview */}
          <div className="lg:col-span-6">
            <div className="rounded-2xl border border-zinc-800/90 bg-zinc-900/60 p-5 shadow-2xl backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 pb-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-zinc-300">
                  <Mail className="h-4 w-4 text-sky-400" />
                  Interactive Tone Preview
                </div>
                <div className="flex gap-1.5">
                  {Object.entries(PREVIEW_TONES).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPreviewTone(key)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${
                        previewTone === key
                          ? 'bg-sky-500/20 text-sky-200 ring-1 ring-sky-500/50'
                          : 'bg-zinc-950/70 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="rounded-xl border border-zinc-800 bg-zinc-950/80 px-3.5 py-2.5 text-xs">
                  <span className="font-semibold text-zinc-500">Subject: </span>
                  <span className="font-medium text-zinc-100">{activePreview.subject}</span>
                </div>
                <div className="whitespace-pre-wrap rounded-xl border border-zinc-800 bg-zinc-950/80 p-4 text-xs leading-relaxed text-zinc-300">
                  {activePreview.body}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-t border-zinc-800/70 bg-zinc-950/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-zinc-50">
              Built for fast, intentional communication
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Every module in SENT focuses on turning your intent into ready-to-send writing.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className="rounded-2xl border border-zinc-800/90 bg-zinc-900/50 p-5"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-500/15 text-sky-400">
                  <Icon className="h-4 w-4" />
                </div>
                <h3 className="mt-3 font-display text-sm font-semibold text-zinc-100">{title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-zinc-50">How SENT Works</h2>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-zinc-800/90 bg-zinc-900/40 p-5"
              >
                <span className="text-xs font-bold tracking-wider text-sky-400">
                  STEP {item.step}
                </span>
                <h3 className="mt-2 font-display text-base font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ + CTA */}
      <section className="border-t border-zinc-800/70 bg-zinc-950/40 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-zinc-50">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 space-y-3">
                {FAQS.map((faq) => (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-zinc-800/90 bg-zinc-900/50 p-4"
                  >
                    <h3 className="text-sm font-semibold text-zinc-100">{faq.q}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-sky-500/25 bg-gradient-to-br from-sky-500/10 to-blue-600/10 p-8 lg:col-span-5">
              <BrandLogo size="lg" />
              <h3 className="mt-4 font-display text-xl font-bold text-zinc-50">
                Ready to write better emails?
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                Jump straight into the SENT composition workspace—no account or sign-up required.
              </p>
              <div className="mt-6">
                <Link to="/workspace">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">
                    Launch Workspace
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
