import { aiService } from '../../ai/ai.service.js';
import { promptBuilder } from '../../ai/prompt-builder.js';
import { personasService } from '../../personas/personas.service.js';

export const createEmailImprovementService = (ai = aiService, personas = personasService) => ({
  async improveEmail({ subject, body, mode, tone, length, instructions, personaId, persona }) {
    const personaContext = personas.resolvePersonaContext({ personaId, persona });

    const { systemPrompt, userPrompt } = promptBuilder.buildImprovePrompt({
      subject,
      body,
      mode,
      tone,
      length,
      instructions,
      personaContext,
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
