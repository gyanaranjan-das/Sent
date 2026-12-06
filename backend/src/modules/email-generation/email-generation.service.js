import { aiService } from '../../ai/ai.service.js';
import { promptBuilder } from '../../ai/prompt-builder.js';

export const createEmailGenerationService = (ai = aiService) => ({
  async generateEmail({ description, tone, length, context }) {
    const { systemPrompt, userPrompt } = promptBuilder.buildGeneratePrompt({
      description,
      tone,
      length,
      context,
    });

    const result = await ai.generateStructuredEmail({
      systemPrompt,
      userPrompt,
      temperature: 0.55,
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

export const emailGenerationService = createEmailGenerationService();
