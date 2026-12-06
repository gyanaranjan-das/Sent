import request from 'supertest';
import { describe, expect, it, vi } from 'vitest';
import { createApp } from '../../src/app.js';
import { createEmailDeliveryController } from '../../src/modules/email-delivery/email-delivery.controller.js';
import { createEmailDeliveryRouter } from '../../src/modules/email-delivery/email-delivery.routes.js';
import { createEmailGenerationController } from '../../src/modules/email-generation/email-generation.controller.js';
import { createEmailGenerationRouter } from '../../src/modules/email-generation/email-generation.routes.js';
import { createEmailImprovementController } from '../../src/modules/email-improvement/email-improvement.controller.js';
import { createEmailImprovementRouter } from '../../src/modules/email-improvement/email-improvement.routes.js';
import { createEmailRewriteController } from '../../src/modules/email-rewrite/email-rewrite.controller.js';
import { createEmailRewriteRouter } from '../../src/modules/email-rewrite/email-rewrite.routes.js';

describe('Backend REST API Integration (Supertest)', () => {
  const app = createApp();

  it('GET /api/v1/health returns 200 and capability flags', async () => {
    const res = await request(app).get('/api/v1/health');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('Server is healthy');
    expect(res.body.data.status).toBe('ok');
    expect(typeof res.body.data.capabilities.aiConfigured).toBe('boolean');
    expect(typeof res.body.data.capabilities.emailDeliveryConfigured).toBe('boolean');
  });

  it('POST /api/v1/emails/generate validates payload and returns structured error', async () => {
    const res = await request(app)
      .post('/api/v1/emails/generate')
      .send({ description: 'hi', tone: 'formal', length: 'short' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
    expect(Array.isArray(res.body.error.details)).toBe(true);
  });

  it('POST /api/v1/emails/send validates recipient email', async () => {
    const res = await request(app)
      .post('/api/v1/emails/send')
      .send({ to: 'not-an-email', subject: 'Test', body: 'Hello' });

    expect(res.status).toBe(400);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('VALIDATION_ERROR');
  });

  it('processes generate, improve, rewrite, and send routes end-to-end with mocked services', async () => {
    const testApp = createApp({
      generationRouter: createEmailGenerationRouter(
        createEmailGenerationController({
          generateEmail: vi.fn().mockResolvedValue({
            subject: 'Internship Opportunity Request',
            body: 'Dear Hiring Manager,\n\nI am writing to inquire about internship opportunities.',
            tone: 'formal',
            length: 'medium',
            meta: { provider: 'mock', model: 'mock-llm' },
          }),
        })
      ),
      improvementRouter: createEmailImprovementRouter(
        createEmailImprovementController({
          improveEmail: vi.fn().mockResolvedValue({
            subject: 'Updated Subject',
            body: 'Polished body text.',
            mode: 'polish',
            tone: 'professional',
            meta: { provider: 'mock', model: 'mock-llm' },
          }),
        })
      ),
      rewriteRouter: createEmailRewriteRouter(
        createEmailRewriteController({
          rewriteEmail: vi.fn().mockResolvedValue({
            subject: 'Rewritten Subject',
            body: 'Friendly rewritten body.',
            tone: 'friendly',
            length: 'short',
            meta: { provider: 'mock', model: 'mock-llm' },
          }),
        })
      ),
      deliveryRouter: createEmailDeliveryRouter(
        createEmailDeliveryController({
          sendEmail: vi.fn().mockResolvedValue({
            id: 'email_123',
            status: 'accepted',
          }),
        })
      ),
    });

    const genRes = await request(testApp)
      .post('/api/v1/emails/generate')
      .send({ description: 'Request an internship opportunity', tone: 'formal', length: 'medium' });
    expect(genRes.status).toBe(200);
    expect(genRes.body.success).toBe(true);
    expect(genRes.body.data.subject).toBe('Internship Opportunity Request');

    const impRes = await request(testApp)
      .post('/api/v1/emails/improve')
      .send({
        subject: 'hi',
        body: 'pls check this draft asap',
        tone: 'professional',
        instructions: 'Make it polite',
      });
    expect(impRes.status).toBe(200);
    expect(impRes.body.data.body).toBe('Polished body text.');

    const rewRes = await request(testApp)
      .post('/api/v1/emails/rewrite')
      .send({ subject: 'hi', body: 'can we talk tomorrow?', tone: 'friendly', length: 'short' });
    expect(rewRes.status).toBe(200);
    expect(rewRes.body.data.tone).toBe('friendly');

    const sendRes = await request(testApp)
      .post('/api/v1/emails/send')
      .send({
        to: 'recipient@example.com',
        subject: 'Internship Opportunity Request',
        body: 'Dear Hiring Manager...',
      });
    expect(sendRes.status).toBe(200);
    expect(sendRes.body.message).toBe('Email accepted by delivery provider');
    expect(sendRes.body.data.id).toBe('email_123');
    expect(sendRes.body.data.status).toBe('accepted');
  });

  it('returns 404 JSON for unknown routes', async () => {
    const res = await request(app).get('/api/v1/unknown');
    expect(res.status).toBe(404);
    expect(res.body.success).toBe(false);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });
});
