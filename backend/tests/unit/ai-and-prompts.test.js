import { describe, expect, it, vi } from 'vitest';
import { parseAiEmailResponse } from '../../src/ai/ai-response.parser.js';
import { createAiService } from '../../src/ai/ai.service.js';
import { promptBuilder } from '../../src/ai/prompt-builder.js';
import { createEmailGenerationService } from '../../src/modules/email-generation/email-generation.service.js';
import { createEmailImprovementService } from '../../src/modules/email-improvement/email-improvement.service.js';
import { createEmailRewriteService } from '../../src/modules/email-rewrite/email-rewrite.service.js';
import { ApiError } from '../../src/utils/api-error.js';

describe('Prompt builder & AI response parser', () => {
  it('builds generate prompt with anti-hallucination rules, tone, length, and description', () => {
    const { systemPrompt, userPrompt } = promptBuilder.buildGeneratePrompt({
      description: 'Request an internship in frontend development.',
      tone: 'persuasive',
      length: 'short',
      context: 'Final year CS student',
    });

    expect(systemPrompt).toMatch(/"subject"/);
    expect(systemPrompt).toMatch(/"body"/);
    expect(systemPrompt).toMatch(/Never invent personal details/i);
    expect(userPrompt).toMatch(/Persuasive/);
    expect(userPrompt).toMatch(/Short/);
    expect(userPrompt).toMatch(/Request an internship in frontend development\./);
    expect(userPrompt).toMatch(/Final year CS student/);
  });

  it('builds improve and rewrite prompts properly', () => {
    const improve = promptBuilder.buildImprovePrompt({
      subject: 'Hi',
      body: 'pls send me the report asap thx',
      mode: 'grammar',
      tone: 'professional',
      instructions: 'Make it polite',
    });
    expect(improve.userPrompt).toMatch(/Fix all grammar/);
    expect(improve.userPrompt).toMatch(/Make it polite/);

    const rewrite = promptBuilder.buildRewritePrompt({
      subject: 'Meeting',
      body: 'Can we meet tomorrow?',
      tone: 'formal',
      length: 'detailed',
    });
    expect(rewrite.userPrompt).toMatch(/Formal/);
    expect(rewrite.userPrompt).toMatch(/Detailed/);
  });

  it('parses valid JSON, strips code fences, and normalizes line breaks', () => {
    const parsed = parseAiEmailResponse(
      '```json\n{"subject":"Frontend\\nInternship Inquiry","body":"Dear Hiring Team,\\r\\n\\r\\n\\r\\nI am writing to express my interest."}\n```'
    );
    expect(parsed.subject).toBe('Frontend Internship Inquiry');
    expect(parsed.body).toBe('Dear Hiring Team,\n\nI am writing to express my interest.');
  });

  it('throws ApiError on malformed JSON or missing fields', () => {
    expect(() => parseAiEmailResponse('not-json')).toThrow(ApiError);
    expect(() => parseAiEmailResponse('{"subject":"Only subject"}')).toThrow(ApiError);
  });

  it('delegates to AI transport across generation, improvement, and rewrite services', async () => {
    const mockTransport = {
      generateJson: vi.fn().mockResolvedValue({
        rawContent: JSON.stringify({
          subject: 'Application for Frontend Internship',
          body: 'Hello Team,\n\nI would love to join as a frontend intern.\n\nBest,\nAlex',
        }),
        provider: 'mock',
        model: 'mock-model',
      }),
    };

    const ai = createAiService(mockTransport);
    const genService = createEmailGenerationService(ai);
    const impService = createEmailImprovementService(ai);
    const rewService = createEmailRewriteService(ai);

    const generated = await genService.generateEmail({
      description: 'Write an internship request email',
      tone: 'professional',
      length: 'medium',
      context: '',
    });
    expect(generated.subject).toBe('Application for Frontend Internship');
    expect(generated.meta.provider).toBe('mock');

    const improved = await impService.improveEmail({
      subject: 'Hey',
      body: 'i want job pls',
      mode: 'polish',
      tone: 'formal',
    });
    expect(improved.mode).toBe('polish');
    expect(improved.tone).toBe('formal');

    const rewritten = await rewService.rewriteEmail({
      subject: 'Hey',
      body: 'Can we meet?',
      tone: 'concise',
      length: 'short',
    });
    expect(rewritten.tone).toBe('concise');
    expect(rewritten.length).toBe('short');
  });
});
