import { aiService } from '../../ai/ai.service.js';
import { promptBuilder } from '../../ai/prompt-builder.js';
import { personasService } from '../../personas/personas.service.js';

export const createEmailRewriteService = (ai = aiService, personas = personasService) => ({
  async rewriteEmail({ subject, body, tone, length, personaId, persona }) {
    const personaContext = personas.resolvePersonaContext({ personaId, persona });

    const { systemPrompt, userPrompt } = promptBuilder.buildRewritePrompt({
      subject,
      body,
      tone,
      length,
      personaContext,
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
