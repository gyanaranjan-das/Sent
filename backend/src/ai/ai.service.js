import { groqConfig } from '../config/groq.js';
import { ApiError } from '../utils/api-error.js';
import { getGroqClient } from './ai.client.js';
import { handleAiError, isTransientAiError } from './ai-error.handler.js';
import { parseAiEmailResponse } from './ai-response.parser.js';

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const defaultGroqTransport = {
  async generateJson({ systemPrompt, userPrompt, temperature = 0.5 }) {
    const client = getGroqClient();
    const maxAttempts = 2;

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), groqConfig.timeoutMs);

      try {
        const completion = await client.chat.completions.create(
          {
            model: groqConfig.model,
            temperature,
            max_tokens: groqConfig.maxTokens,
            response_format: { type: 'json_object' },
            messages: [
              { role: 'system', content: systemPrompt },
              { role: 'user', content: userPrompt },
            ],
          },
          { signal: controller.signal }
        );

        const content = completion?.choices?.[0]?.message?.content;
        if (!content) {
          throw new ApiError(
            502,
            'AI_EMPTY_RESPONSE',
            'The AI provider returned an empty response.'
          );
        }

        return {
          rawContent: content,
          model: completion.model || groqConfig.model,
          provider: 'groq',
        };
      } catch (error) {
        if (error instanceof ApiError) {
          throw error;
        }
        if (isTransientAiError(error) && attempt < maxAttempts) {
          await sleep(450);
          continue;
        }
        handleAiError(error);
      } finally {
        clearTimeout(timeoutId);
      }
    }
  },
};

export const createAiService = (transport = defaultGroqTransport) => ({
  async generateStructuredEmail({ systemPrompt, userPrompt, temperature = 0.5 }) {
    if (!systemPrompt || !userPrompt) {
      throw new ApiError(500, 'AI_INVALID_PROMPT', 'Prompt configuration is incomplete.');
    }

    const response = await transport.generateJson({
      systemPrompt,
      userPrompt,
      temperature,
    });

    const email = parseAiEmailResponse(response.rawContent);

    return {
      ...email,
      meta: {
        provider: response.provider,
        model: response.model,
      },
    };
  },
});

export const aiService = createAiService();
