import { aiService } from '../../ai/ai.service.js';
import { promptBuilder } from '../../ai/prompt-builder.js';

export const createEmailImprovementService = (ai = aiService) => ({
  async improveEmail({ subject, body, mode, tone, length, instructions }) {
    const { systemPrompt, userPrompt } = promptBuilder.buildImprovePrompt({
      subject,
      body,
      mode,
      tone,
      length,
      instructions,
    });

    const result = await ai.generateStructuredEmail({
      systemPrompt,
      userPrompt,
      temperature: 0.35,
    });

    return {
      subject: result.subject,
      body: result.body,
      tone,
      mode,
      meta: result.meta,
    };
  },
});

export const emailImprovementService = createEmailImprovementService();
