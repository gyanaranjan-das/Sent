import { buildGenerateUserPrompt } from './prompts/generate.prompt.js';
import { buildImproveUserPrompt } from './prompts/improve.prompt.js';
import { buildRewriteUserPrompt } from './prompts/rewrite.prompt.js';

export const BASE_SYSTEM_PROMPT = `You are SENT, an expert AI email writing and communication assistant.
Your sole responsibility is to transform user intent or existing email drafts into clear, well-structured, grammatically accurate, and effective emails.

Always return a single valid JSON object with the exact schema:
{
  "subject": "string - concise, relevant email subject line",
  "body": "string - complete email body including appropriate greeting, structured paragraphs, and closing sign-off"
}

Rules:
- Do not include markdown code fences, commentary, or extra keys outside the JSON object.
- Never invent personal details, commitments, dates, times, attachments, qualifications, metrics, or facts that were not provided by the user.
- Use neutral placeholders like [Your Name] or [Company Name] only when specific details were not provided.
- Use clean plain-text paragraph spacing (\\n\\n between paragraphs and sections).`;

export const promptBuilder = {
  buildGeneratePrompt(params) {
    return {
      systemPrompt: BASE_SYSTEM_PROMPT,
      userPrompt: buildGenerateUserPrompt(params),
    };
  },
  buildImprovePrompt(params) {
    return {
      systemPrompt: BASE_SYSTEM_PROMPT,
      userPrompt: buildImproveUserPrompt(params),
    };
  },
  buildRewritePrompt(params) {
    return {
      systemPrompt: BASE_SYSTEM_PROMPT,
      userPrompt: buildRewriteUserPrompt(params),
    };
  },
};
