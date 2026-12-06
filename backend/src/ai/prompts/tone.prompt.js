import { WRITING_TONES } from '../../constants/emailOptions.js';

export const getTonePrompt = (tone) => {
  const toneConfig = WRITING_TONES[tone] || WRITING_TONES.professional;
  return `Writing Tone (${toneConfig.label}): ${toneConfig.instruction}`;
};
