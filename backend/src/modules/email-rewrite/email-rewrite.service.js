import { aiService } from '../../ai/ai.service.js';
import { promptBuilder } from '../../ai/prompt-builder.js';

export const createEmailRewriteService = (ai = aiService) => ({
  async rewriteEmail({ subject, body, tone, length }) {
    const { systemPrompt, userPrompt } = promptBuilder.buildRewritePrompt({
      subject,
      body,
      tone,
      length,
    });

    const result = await ai.generateStructuredEmail({
      systemPrompt,
      userPrompt,
      temperature: 0.45,
    });

    return {
      subject: result.subject,
      body: result.body,
      tone,
      length,
      meta: result.meta,
    };
  },
});

export const emailRewriteService = createEmailRewriteService();
