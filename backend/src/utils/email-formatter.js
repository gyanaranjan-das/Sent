import { normalizeLineBreaks } from './text-formatter.js';

export const normalizeEmailOutput = ({ subject, body }) => ({
  subject: normalizeLineBreaks(subject).replace(/\n+/g, ' '),
  body: normalizeLineBreaks(body).replace(/\n{3,}/g, '\n\n'),
});
