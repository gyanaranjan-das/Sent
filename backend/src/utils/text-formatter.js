export const sanitizeText = (value) =>
  typeof value === 'string'
    ? value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim()
    : value;

export const normalizeLineBreaks = (value) =>
  typeof value === 'string' ? value.replace(/\r\n/g, '\n').trim() : '';
