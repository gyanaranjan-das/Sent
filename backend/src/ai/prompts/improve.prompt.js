import { EMAIL_LENGTHS, IMPROVEMENT_MODES } from '../../constants/emailOptions.js';
import { getExpandPrompt } from './expand.prompt.js';
import { getGrammarPrompt } from './grammar.prompt.js';
import { getShortenPrompt } from './shorten.prompt.js';
import { getTonePrompt } from './tone.prompt.js';

const MODE_PROMPT_MAP = {
  grammar: getGrammarPrompt,
  shorten: getShortenPrompt,
  expand: getExpandPrompt,
};

export const buildImproveUserPrompt = ({
  subject,
  body,
  mode,
  tone,
  length,
  instructions,
  personaContext,
}) => {
  const modeConfig = IMPROVEMENT_MODES[mode] || IMPROVEMENT_MODES.polish;
  const modeInstruction = MODE_PROMPT_MAP[mode] ? MODE_PROMPT_MAP[mode]() : modeConfig.instruction;

  const lines = [
    'Task: Improve and refine the following existing email draft while preserving its original communication intent and factual details.',
    `Refinement Mode (${modeConfig.label}): ${modeInstruction}`,
  ];

  if (tone) {
    lines.push(getTonePrompt(tone));
  }
  if (length && EMAIL_LENGTHS[length]) {
    const lengthConfig = EMAIL_LENGTHS[length];
    lines.push(`Target Length (${lengthConfig.label}): ${lengthConfig.instruction}`);
  }
  if (personaContext?.summary) {
    lines.push(`Active Writing Persona Context:\n${personaContext.summary}`);
  }
  if (instructions) {
    lines.push(`Additional Improvement Instructions:\n"""\n${instructions}\n"""`);
  }

  lines.push(
    `Original Subject: ${subject || '(No subject provided — generate an appropriate subject)'}`,
    `Original Email Body:\n"""\n${body}\n"""`
  );

  return lines.join('\n\n');
};
