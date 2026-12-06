export const TOPICAL_PILLARS = [
  {
    id: 'email-generation',
    pillar: 'AI Email Generation',
    hubRoute: '/app/write',
    summary: 'Transform short natural-language descriptions into complete, structured emails.',
    clusters: [
      { topic: 'Internship & Job Application Emails', intent: 'Transactional / Utility', target: '/app/write' },
      { topic: 'Client & Sales Outreach Drafts', intent: 'Commercial / Productivity', target: '/app/write' },
      { topic: 'Interview Follow-Ups & Thank-You Notes', intent: 'Workflow / Communication', target: '/app/write' },
      { topic: 'Academic & Professor Inquiries', intent: 'Educational / Formal', target: '/app/write' },
    ],
  },
  {
    id: 'draft-refinement',
    pillar: 'Grammar & Draft Improvement',
    hubRoute: '/app/improve',
    summary: 'Polish existing drafts for grammar, punctuation, clarity, and professional phrasing.',
    clusters: [
      { topic: 'Grammar & Spelling Correction', intent: 'Editing / Utility', target: '/app/improve' },
      { topic: 'Sentence Restructuring & Readability', intent: 'Clarity Enhancement', target: '/app/improve' },
      { topic: 'Repetition Removal & Conciseness', intent: 'Editorial Polish', target: '/app/improve' },
    ],
  },
  {
    id: 'tone-rewrite',
    pillar: 'Tone & Length Transformation',
    hubRoute: '/app/rewrite',
    summary: 'Adapt existing emails across 5 tones and 3 lengths without altering factual meaning.',
    clusters: [
      { topic: 'Formal, Professional & Executive Rewriting', intent: 'Style Adaptation', target: '/app/rewrite' },
      { topic: 'Friendly & Conversational Rewriting', intent: 'Relationship Building', target: '/app/rewrite' },
      { topic: 'Shortening & Expansion Control', intent: 'Verbosity Control', target: '/app/rewrite' },
    ],
  },
  {
    id: 'persona-management',
    pillar: 'Role-Based AI Personas',
    hubRoute: '/app/personas',
    summary: 'Configure role-specific writing behavior with 12 built-in personas or custom builders.',
    clusters: [
      { topic: 'Official SENT Persona Library (12 Roles)', intent: 'Discovery / Selection', target: '/app/personas' },
      { topic: 'Custom Persona Builder (10 Writing Styles)', intent: 'Personalization', target: '/app/personas' },
      { topic: 'Official Persona Request Workflow', intent: 'Community Feedback', target: '/app/personas' },
    ],
  },
];

export const ICP_KEYWORD_RESEARCH = [
  {
    icp: 'Students & Job Seekers',
    painPoint: 'Unsure how to sound professional in cold internship or recruiter emails.',
    primaryKeywords: ['ai internship email generator', 'professional job inquiry email writer'],
    secondaryKeywords: ['formal email tone converter', 'polite follow up email after interview'],
    recommendedRoute: '/app/write',
  },
  {
    icp: 'Founders & Sales Executives',
    painPoint: 'Spending too much time writing persuasive outreach and investor/client updates.',
    primaryKeywords: ['ai sales outreach email assistant', 'persuasive business email rewriter'],
    secondaryKeywords: ['concise founder email templates', 'tone-controlled email drafting'],
    recommendedRoute: '/app/personas',
  },
  {
    icp: 'Technical Project Managers',
    painPoint: 'Translating complex sprint blockers and status updates into clear stakeholder emails.',
    primaryKeywords: ['technical project update email generator', 'structured status email writer'],
    secondaryKeywords: ['clarify rough draft email', 'rewrite technical email for clients'],
    recommendedRoute: '/app/improve',
  },
  {
    icp: 'Professors, HR & Support Teams',
    painPoint: 'Maintaining consistent, empathetic, or formal tone across high-volume replies.',
    primaryKeywords: ['ai email grammar and clarity improver', 'rewrite email in friendly tone'],
    secondaryKeywords: ['academic email writing assistant', 'hr communication email polisher'],
    recommendedRoute: '/app/rewrite',
  },
];

export const INFO_GAIN_STACK = [
  {
    layer: '01 • Schema-Constrained Output',
    detail:
      'Every AI call enforces structured JSON ({ subject, body }) validated by Zod before reaching the UI—eliminating chatty preamble and markdown wrappers.',
  },
  {
    layer: '02 • Anti-Hallucination Prompt Guardrails',
    detail:
      'System prompts explicitly forbid inventing personal details, dates, attachments, metrics, or commitments not supplied by the user.',
  },
  {
    layer: '03 • Separated Baseline vs. Editable State',
    detail:
      'SENT preserves the original AI-generated draft separately from user edits, enabling one-click Revert and confirmation before overwriting manual changes.',
  },
  {
    layer: '04 • Untrusted Custom Persona Isolation',
    detail:
      'User-defined persona instructions are wrapped as untrusted style preferences so they cannot override system safety or explicit tone/length controls.',
  },
  {
    layer: '05 • Explicit Human-in-the-Loop Delivery',
    detail:
      'Optional Resend delivery requires explicit recipient entry and manual confirmation—SENT never auto-sends generated emails.',
  },
];

export const SITEMAP_GROUPS = [
  {
    title: 'Core Application & Workspace',
    links: [
      { label: 'Landing Page (Overview)', path: '/', description: 'Product introduction, tone preview, features, and FAQ' },
      { label: 'Write Email', path: '/app/write', description: 'Generate new emails from natural-language descriptions' },
      { label: 'Improve Email', path: '/app/improve', description: 'Fix grammar, spelling, clarity, and structure' },
      { label: 'Rewrite Email', path: '/app/rewrite', description: 'Transform existing emails across tones and lengths' },
      { label: 'AI Personas', path: '/app/personas', description: 'Browse 12 official personas, build custom personas, or request new ones' },
    ],
  },
  {
    title: 'Architecture, SEO & AI Discovery',
    links: [
      { label: 'Topical Map & ICP Keywords', path: '/topical-map', description: 'Pillar-cluster map, info gain stacking, and ICP keyword research' },
      { label: 'AI Info Page', path: '/ai-info', description: 'Canonical capabilities, boundaries, and API overview for AI systems' },
      { label: 'About SENT', path: '/about', description: 'Core product philosophy and security principles' },
      { label: 'HTML Sitemap', path: '/sitemap', description: 'Complete human-navigable index of SENT pages' },
    ],
  },
  {
    title: 'Machine-Readable Endpoints',
    links: [
      { label: 'Entity Map (JSON-LD)', path: '/entitymap.json', external: true, description: 'Structured Schema.org entity graph for SENT' },
      { label: 'XML Sitemap', path: '/sitemap.xml', external: true, description: 'Standard XML sitemap for search crawlers' },
    ],
  },
];
