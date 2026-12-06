export const WRITING_TONES = {
  formal: {
    id: 'formal',
    label: 'Formal',
    instruction:
      'Use a formal, respectful, and highly structured tone. Avoid contractions and casual phrasing.',
  },
  friendly: {
    id: 'friendly',
    label: 'Friendly',
    instruction:
      'Use a warm, approachable, and conversational tone while remaining polite and clear.',
  },
  concise: {
    id: 'concise',
    label: 'Concise',
    instruction:
      'Use a short, direct, and information-focused tone. Eliminate filler words and get straight to the point.',
  },
  professional: {
    id: 'professional',
    label: 'Professional',
    instruction:
      'Use a clear, polished, and business-oriented tone suitable for workplace and client communication.',
  },
  persuasive: {
    id: 'persuasive',
    label: 'Persuasive',
    instruction:
      'Use convincing, value-driven language focused on influencing decisions and motivating a clear next step.',
  },
};

export const EMAIL_LENGTHS = {
  short: {
    id: 'short',
    label: 'Short',
    instruction: 'Keep the email minimal and direct (around 50-90 words, 1-2 brief paragraphs).',
  },
  medium: {
    id: 'medium',
    label: 'Medium',
    instruction: 'Use a balanced structure with relevant details (around 100-180 words, 2-3 paragraphs).',
  },
  detailed: {
    id: 'detailed',
    label: 'Detailed',
    instruction:
      'Provide an expanded email with thorough context, supporting points, and clear next steps (around 200-320 words, 3-4 paragraphs).',
  },
};

export const IMPROVEMENT_MODES = {
  polish: {
    id: 'polish',
    label: 'Full Polish',
    instruction:
      'Correct all grammar, spelling, and punctuation errors, improve sentence structure, remove repetition, and enhance overall clarity and professional language.',
  },
  grammar: {
    id: 'grammar',
    label: 'Grammar & Clarity',
    instruction:
      'Fix grammar, spelling, punctuation, and awkward phrasing while preserving the original structure and voice as closely as possible.',
  },
  shorten: {
    id: 'shorten',
    label: 'Shorten',
    instruction:
      'Condense the email by removing redundant words and tightening sentences while preserving every key point and intent.',
  },
  expand: {
    id: 'expand',
    label: 'Expand',
    instruction:
      'Expand the email with helpful context, smoother transitions, and more thorough explanation while keeping the original intent intact.',
  },
};

export const TONE_IDS = Object.keys(WRITING_TONES);
export const LENGTH_IDS = Object.keys(EMAIL_LENGTHS);
export const IMPROVEMENT_MODE_IDS = Object.keys(IMPROVEMENT_MODES);
