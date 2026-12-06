import dotenv from 'dotenv';

dotenv.config();

const parsePort = (value, fallback) => {
  const parsed = Number.parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
};

export const env = {
  port: parsePort(process.env.PORT, 5000),
  nodeEnv: process.env.NODE_ENV || 'development',
  clientUrl: process.env.CLIENT_URL || 'http://localhost:5173',
  groqApiKey: process.env.GROQ_API_KEY || '',
  groqModel: process.env.GROQ_MODEL || 'llama-3.3-70b-versatile',
  resendApiKey: process.env.RESEND_API_KEY || '',
  resendFromEmail: process.env.RESEND_FROM_EMAIL || '',
  aiTimeoutMs: parsePort(process.env.AI_TIMEOUT_MS, 25000),
  emailTimeoutMs: parsePort(process.env.EMAIL_TIMEOUT_MS, 15000),
};

export const isPlaceholder = (value) => {
  if (!value) return true;
  return (
    value.startsWith('your_') ||
    value.includes('placeholder') ||
    value.trim() === ''
  );
};
