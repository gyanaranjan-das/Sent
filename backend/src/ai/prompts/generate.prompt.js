import { EMAIL_LENGTHS } from '../../constants/emailOptions.js';
import { getTonePrompt } from './tone.prompt.js';

export const buildGenerateUserPrompt = ({ description, tone, length, context }) => {
  const lengthConfig = EMAIL_LENGTHS[length] || EMAIL_LENGTHS.medium;
  const lines = [
    'Task: Generate a complete email from the following description.',
    getTonePrompt(tone),
    `Target Length (${lengthConfig.label}): ${lengthConfig.instruction}`,
    `User Description:\n"""\n${description}\n"""`,
  ];

  if (context) {
    lines.push(`Additional Context:\n"""\n${context}\n"""`);
  }

  return lines.join('\n\n');
};
