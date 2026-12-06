export const WRITING_TONES = [
  {
    id: 'professional',
    label: 'Professional',
    description: 'Clear, polished, and business-oriented',
  },
  {
    id: 'formal',
    label: 'Formal',
    description: 'Respectful and structured',
  },
  {
    id: 'friendly',
    label: 'Friendly',
    description: 'Warm and conversational',
  },
  {
    id: 'concise',
    label: 'Concise',
    description: 'Short, direct, and focused',
  },
  {
    id: 'persuasive',
    label: 'Persuasive',
    description: 'Convincing and action-driven',
  },
];

export const EMAIL_LENGTHS = [
  { id: 'short', label: 'Short', hint: 'Minimal & direct' },
  { id: 'medium', label: 'Medium', hint: 'Balanced detail' },
  { id: 'detailed', label: 'Detailed', hint: 'Expanded context' },
];

export const IMPROVEMENT_MODES = [
  { id: 'polish', label: 'Full Polish', description: 'Grammar, clarity, flow & tone' },
  { id: 'grammar', label: 'Grammar & Clarity', description: 'Fix errors while keeping your voice' },
  { id: 'shorten', label: 'Shorten', description: 'Tighten and remove fluff' },
  { id: 'expand', label: 'Expand', description: 'Add helpful context and detail' },
];

export const QUICK_EXAMPLES = [
  {
    label: 'Frontend Internship',
    instructions:
      'Write an email to a software company requesting an internship opportunity in frontend development.',
    tone: 'professional',
    length: 'medium',
  },
  {
    label: 'Interview Follow-up',
    instructions:
      'Write a thank-you follow-up email after a product engineering interview, reiterating my enthusiasm for the team.',
    tone: 'friendly',
    length: 'short',
  },
  {
    label: 'Project Proposal Pitch',
    instructions:
      'Pitch a website redesign and performance optimization project to a prospective client, highlighting faster load times and higher conversions.',
    tone: 'persuasive',
    length: 'medium',
  },
];
