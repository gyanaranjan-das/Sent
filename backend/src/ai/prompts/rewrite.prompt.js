import { EMAIL_LENGTHS } from '../../constants/emailOptions.js';
import { getTonePrompt } from './tone.prompt.js';

export const buildRewriteUserPrompt = ({
  subject,
  body,
  tone,
  length,
  personaContext,
}) => {
  const lengthConfig = EMAIL_LENGTHS[length] || EMAIL_LENGTHS.medium;
  const lines = [
    'Task: Rewrite the following email in the requested writing tone and length while preserving the core message, intent, and facts.',
    getTonePrompt(tone),
    `Target Length (${lengthConfig.label}): ${lengthConfig.instruction}`,
  ];

  if (personaContext?.summary) {
    lines.push(`Active Writing Persona Context:\n${personaContext.summary}`);
  }

  lines.push(
    `Original Subject: ${subject || '(No subject provided — generate an appropriate subject)'}`,
    `Original Email Body:\n"""\n${body}\n"""`
  );

  return lines.join('\n\n');
};
