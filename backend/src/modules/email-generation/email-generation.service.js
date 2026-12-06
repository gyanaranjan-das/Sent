import { aiService } from '../../ai/ai.service.js';
import { promptBuilder } from '../../ai/prompt-builder.js';
import { personasService } from '../../personas/personas.service.js';

export const createEmailGenerationService = (ai = aiService, personas = personasService) => ({
  async generateEmail({ description, tone, length, context, personaId, persona }) {
    const personaContext = personas.resolvePersonaContext({ personaId, persona });

    const { systemPrompt, userPrompt } = promptBuilder.buildGeneratePrompt({
      description,
      tone,
      length,
      context,
      personaContext,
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
