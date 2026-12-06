import {
  ArrowRight,
  ChevronDown,
  Mail,
  RefreshCw,
  Send,
  Sliders,
  Sparkles,
  SpellCheck,
  Wand2,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/button.jsx';
import { Reveal } from '../../components/ui/reveal.jsx';
import { BrandLogo } from '../branding/BrandLogo.jsx';

const PREVIEW_TONES = {
  professional: {
    label: 'Professional',
    subject: 'Frontend Engineering Internship Inquiry',
    body: 'Dear Hiring Team,\n\nI am writing to express my interest in a Frontend Engineering internship with your team. I have built responsive React and JavaScript interfaces and would welcome the opportunity to contribute.\n\nBest regards,\n[Your Name]',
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
    title: 'AI Email Generation',
    route: '/app/write',
    description:
      'Describe what you need in plain language and get a structured subject, greeting, body, and sign-off.',
  },
  {
    icon: Sliders,
    title: 'Multiple Writing Tones',
    route: '/app/personas',
    description:
      'Choose Formal, Friendly, Concise, Professional, or Persuasive styles—or pair with 12+ AI Personas.',
  },
  {
    icon: Wand2,
    title: 'Email Improvement',
    route: '/app/improve',
    description:
      'Paste rough drafts to elevate phrasing, clarity, and structure while preserving your original intent.',
  },
  {
    icon: SpellCheck,
    title: 'Grammar Correction',
    route: '/app/improve',
    description:
      'Eliminate spelling, punctuation, and grammatical mistakes automatically without changing your meaning.',
  },
  {
    icon: RefreshCw,
    title: 'Smart Rewriting',
    route: '/app/rewrite',
    description:
      'Transform informal notes into polished business emails, or shorten and expand drafts on demand.',
  },
  {
    icon: Send,
    title: 'Email Delivery',
    route: '/app/write',
    description:
      'Copy formatted plain text in one click or explicitly send your approved draft through Resend.',
  },
];

const STEPS = [
  {
    step: '01',
    title: 'Describe your email',
    text: 'Enter natural-language intent or paste an existing draft.',
    previewLabel: 'Prompt',
    previewValue: '"Request a frontend engineering internship at a software company."',
  },
  {
    step: '02',
    title: 'Choose your preferred tone',
    text: 'Select tone and length to match your recipient.',
    previewLabel: 'Parameters',
    previewValue: 'Tone: Professional  •  Length: Medium  •  Persona: Student',
  },
  {
    step: '03',
    title: 'Generate and refine',
    text: 'Let AI craft the draft, then edit or polish any line.',
    previewLabel: 'Structured Output',
    previewValue: 'Subject: Frontend Engineering Internship Inquiry  —  Editable body ready',
  },
  {
    step: '04',
    title: 'Copy or send',
    text: 'Copy to clipboard or explicitly send via Resend.',
    previewLabel: 'Delivery',
    previewValue: 'Copied plain text to clipboard or confirmed delivery via Resend',
  },
];

const BENEFITS = [
  {
    label: 'Structure',
    title: 'Zero chat clutter',
    detail: 'Outputs clean subject and body fields directly into an editable workspace—no preamble.',
  },
  {
    label: 'Accuracy',
    title: 'Factual guardrails',
    detail: 'Prompts forbid inventing dates, attachments, metrics, or commitments you never supplied.',
  },
  {
    label: 'Control',
    title: 'Baseline preservation',
    detail: 'Manual edits stay separate from AI drafts so you can compare originals or revert anytime.',
  },
  {
    label: 'Safety',
    title: 'Human-gated delivery',
    detail: 'Nothing sends automatically. Every Resend submission requires explicit confirmation.',
  },
];

const FAQS = [
  {
    q: 'What is SENT?',
    a: 'SENT is an AI-powered email writing and communication assistant that turns short natural-language descriptions or rough drafts into polished, ready-to-send emails.',
  },
  {
    q: 'How does AI email generation work?',
    a: 'Your description, selected tone, and length are validated by the Express backend and processed through Groq LLM prompt templates to return a structured subject and body.',
  },
  {
    q: 'Can I choose different writing tones?',
    a: 'Yes. SENT supports Formal, Friendly, Concise, Professional, and Persuasive tones, alongside Short, Medium, and Detailed length controls.',
  },
  {
    q: 'Can I improve existing emails?',
    a: 'Yes. Switch to Improve Email in the workspace to paste an existing draft, fix grammar and clarity, or apply custom improvement instructions.',
  },
  {
    q: 'Can I edit generated emails?',
    a: 'Yes. Both the subject and body are fully editable in the workspace, and your original AI baseline is preserved separately so you can revert anytime.',
  },
  {
    q: 'Can SENT send emails?',
    a: 'Yes, optionally through Resend when configured on the backend. Sending always requires your explicit review and confirmation—SENT never sends automatically.',
  },
  {
    q: 'Do I need an account?',
    a: 'No account or sign-up is required for the MVP. You can open the workspace and start writing immediately.',
  },
];

export function LandingPage() {
  const [previewTone, setPreviewTone] = useState('professional');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeStep, setActiveStep] = useState(0);
  const [isStepPaused, setIsStepPaused] = useState(false);
  const activePreview = PREVIEW_TONES[previewTone];

  useEffect(() => {
    if (isStepPaused) return undefined;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % STEPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [isStepPaused]);

  return (
    <main className="relative">
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-4 pb-16 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h1 className="animate-hero-in font-display text-5xl font-extrabold leading-[1.06] tracking-tight text-[#F0F4F8] sm:text-6xl">
              Write emails that{' '}
              <span className="text-[#60A5FA]">sound like you.</span>
            </h1>

            <p
              style={{ animationDelay: '90ms' }}
              className="animate-hero-in mt-4 max-w-md text-sm leading-relaxed text-[#94A3B8]"
            >
              Turn your thoughts into clear, professional, and well-written emails with the power
              of AI. Describe it. Refine it. Send it.
            </p>

            <div
              style={{ animationDelay: '170ms' }}
              className="animate-hero-in mt-8 flex flex-wrap items-center gap-3"
            >
              <Link to="/app/write">
                <Button variant="primary" size="lg" className="group">
                  Start Writing
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="secondary" size="lg">
                  See How It Works
                </Button>
              </a>
            </div>

            {/* Live Stage Preview Strip */}
            <div
              key={activeStep}
              className="animate-fade-in mt-4 flex flex-col justify-between gap-2 rounded-xl border border-[#262D38] bg-[#0B0E13] px-4 py-3 text-xs sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-[#3B82F6]/15 px-2 py-0.5 text-[11px] font-semibold text-[#60A5FA]">
                  {STEPS[activeStep].previewLabel}
                </span>
                <span className="font-medium text-[#F0F4F8]">
                  {STEPS[activeStep].previewValue}
                </span>
              </div>
              <span className="text-[11px] text-[#94A3B8]">
                Step {STEPS[activeStep].step} of 04
              </span>
            </div>
          </div>

          {/* Product Preview */}
          <div style={{ animationDelay: '130ms' }} className="animate-hero-in lg:col-span-6">
            <div className="rounded-2xl border border-[#262D38]/45 bg-[#262D38]/20 p-5 shadow-2xl backdrop-blur-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#262D38]/35 pb-3.5">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#F0F4F8]">
                  <Mail className="h-4 w-4 text-[#3B82F6]" />
                  Sample Tone Preview
                </div>
                <div className="flex gap-1.5">
                  {Object.entries(PREVIEW_TONES).map(([key, item]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setPreviewTone(key)}
                      className={`rounded-lg px-2.5 py-1 text-[11px] font-medium transition ${previewTone === key
                        ? 'bg-[#3B82F6] font-semibold text-[#FFFFFF]'
                        : 'bg-[#0B0E13]/80 text-[#94A3B8] hover:text-[#F0F4F8]'
                        }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div key={previewTone} className="animate-fade-in mt-4 space-y-3">
                <div className="rounded-xl border border-[#262D38] bg-[#0B0E13] px-3.5 py-2.5 text-xs">
                  <span className="font-semibold text-[#94A3B8]">Subject: </span>
                  <span className="font-medium text-[#F0F4F8]">{activePreview.subject}</span>
                </div>
                <div className="whitespace-pre-wrap rounded-xl border border-[#262D38] bg-[#0B0E13] p-4 text-xs leading-relaxed text-[#F0F4F8]/95">
                  {activePreview.body}
                </div>
              </div>
            </div>

            {/* Live Stage Preview Strip */}
            <div
              key={activeStep}
              className="animate-fade-in mt-4 flex flex-col justify-between gap-2 rounded-xl border border-[#262D38] bg-[#0B0E13] px-4 py-3 text-xs sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-[#3B82F6]/15 px-2 py-0.5 text-[11px] font-semibold text-[#60A5FA]">
                  {STEPS[activeStep].previewLabel}
                </span>
                <span className="font-medium text-[#F0F4F8]">
                  {STEPS[activeStep].previewValue}
                </span>
              </div>
              <span className="text-[11px] text-[#94A3B8]">
                Step {STEPS[activeStep].step} of 04
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="border-t border-[#262D38]/35 bg-[#0B0E13]/45 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#F0F4F8]">
              Built for fast, intentional communication
            </h2>
            <p className="mt-2 text-sm text-[#94A3B8]/80">
              Six focused capabilities designed to take you from rough thought to polished message.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, title, route, description }, idx) => (
              <Reveal key={title} delay={idx * 45}>
                <Link
                  to={route}
                  className="group block h-full rounded-2xl border border-[#262D38] bg-[#161B22] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3B82F6]/70 hover:bg-[#1E242E]"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#3B82F6]/15 text-[#60A5FA] transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-3 font-display text-sm font-semibold text-[#F0F4F8] group-hover:text-[#60A5FA]">
                    {title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{description}</p>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works + Benefits */}
      <section id="how-it-works" className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-2xl font-bold text-[#F0F4F8]">How SENT Works</h2>

          <div
            className="relative mt-8"
            onMouseEnter={() => setIsStepPaused(true)}
            onMouseLeave={() => setIsStepPaused(false)}
          >
            {/* Desktop Flow Progress Track */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-8 right-8 top-7 hidden h-0.5 bg-[#262D38] lg:block"
            >
              <div
                className="h-full bg-[#3B82F6] transition-all duration-500 ease-out"
                style={{ width: `${(activeStep / (STEPS.length - 1)) * 100}%` }}
              />
            </div>

            <div className="relative grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((item, idx) => {
                const isActive = activeStep === idx;
                const isPassed = idx <= activeStep;
                return (
                  <Reveal key={item.step} delay={idx * 60}>
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      onFocus={() => setActiveStep(idx)}
                      className={`group relative flex h-full w-full flex-col rounded-2xl border p-5 text-left transition-all duration-300 ${isActive
                        ? '-translate-y-1 border-[#3B82F6] bg-[#1E242E] shadow-lg'
                        : 'border-[#262D38] bg-[#161B22] hover:border-[#364050]'
                        }`}
                    >
                      <div className="flex w-full items-center justify-between">
                        <span
                          className={`inline-flex h-6 items-center rounded-full px-2.5 text-[11px] font-bold tracking-wider transition-colors duration-300 ${isPassed
                            ? 'bg-[#3B82F6] text-white'
                            : 'bg-[#0B0E13] text-[#94A3B8]'
                            }`}
                        >
                          STEP {item.step}
                        </span>
                        {idx < STEPS.length - 1 && (
                          <ArrowRight
                            className={`hidden h-4 w-4 transition-all duration-300 lg:block ${isActive
                              ? 'translate-x-0.5 text-[#60A5FA]'
                              : 'text-[#262D38] group-hover:text-[#94A3B8]'
                              }`}
                          />
                        )}
                      </div>
                      <h3 className="mt-3 font-display text-base font-semibold text-[#F0F4F8]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">{item.text}</p>
                    </button>
                  </Reveal>
                );
              })}
            </div>

            {/* Live Stage Preview Strip */}
            <div
              key={activeStep}
              className="animate-fade-in mt-4 flex flex-col justify-between gap-2 rounded-xl border border-[#262D38] bg-[#0B0E13] px-4 py-3 text-xs sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-[#3B82F6]/15 px-2 py-0.5 text-[11px] font-semibold text-[#60A5FA]">
                  {STEPS[activeStep].previewLabel}
                </span>
                <span className="font-medium text-[#F0F4F8]">
                  {STEPS[activeStep].previewValue}
                </span>
              </div>
              <span className="text-[11px] text-[#94A3B8]">
                Step {STEPS[activeStep].step} of 04
              </span>
            </div>
          </div>

              <Reveal delay={120}>
                <div className="mt-14 border-t border-[#262D38] pt-12">
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                    <h3 className="font-display text-xl font-bold text-[#F0F4F8]">
                      Built as a focused writing utility, not a chatbot
                    </h3>
                    <span className="text-xs text-[#94A3B8]">
                      Predictable output with full editorial control
                    </span>
                  </div>
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {BENEFITS.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-2xl border border-[#262D38] bg-[#161B22] p-5 transition-colors duration-200 hover:border-[#364050]"
                      >
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#60A5FA]">
                          {item.label}
                        </span>
                        <h4 className="mt-2 font-display text-sm font-semibold text-[#F0F4F8]">
                          {item.title}
                        </h4>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#94A3B8]">{item.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ + Final CTA */}
      <section id="faq" className="border-t border-[#262D38]/35 bg-[#0B0E13]/45 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl font-bold text-[#F0F4F8]">
                Frequently Asked Questions
              </h2>
              <div className="mt-6 space-y-2.5">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-xl border border-[#262D38]/40 bg-[#0E1116]/80"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        className="flex w-full items-center justify-between gap-4 px-4 py-3.5 text-left text-sm font-semibold text-[#F0F4F8]"
                      >
                        <span>{faq.q}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-[#94A3B8] transition-transform ${isOpen ? 'rotate-180 text-[#3B82F6]' : ''
                            }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="animate-fade-in border-t border-[#262D38] px-4 py-3 text-xs leading-relaxed text-[#94A3B8]">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-col justify-center rounded-2xl border border-[#3B82F6]/45 bg-gradient-to-br from-[#262D38]/30 to-[#3B82F6]/15 p-8 lg:col-span-5">
              <BrandLogo size="lg" />
              <h3 className="mt-4 font-display text-xl font-bold text-[#F0F4F8]">
                Your next email starts with a thought.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#94A3B8]/90">
                Let SENT turn that thought into a message worth sending—no account required.
              </p>
              <div className="mt-6">
                <Link to="/app/write">
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">
                    Start Writing
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Live Stage Preview Strip */}
            <div
              key={activeStep}
              className="animate-fade-in mt-4 flex flex-col justify-between gap-2 rounded-xl border border-[#262D38] bg-[#0B0E13] px-4 py-3 text-xs sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-2.5">
                <span className="rounded bg-[#3B82F6]/15 px-2 py-0.5 text-[11px] font-semibold text-[#60A5FA]">
                  {STEPS[activeStep].previewLabel}
                </span>
                <span className="font-medium text-[#F0F4F8]">
                  {STEPS[activeStep].previewValue}
                </span>
              </div>
              <span className="text-[11px] text-[#94A3B8]">
                Step {STEPS[activeStep].step} of 04
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
