import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../../src/app.js';
import { buildGenerateUserPrompt } from '../../src/ai/prompts/generate.prompt.js';
import { buildPersonaContext } from '../../src/personas/utils/persona-context.builder.js';

describe('Persona Management API & Context Builder', () => {
  const app = createApp();

  it('GET /api/v1/personas returns all 12 official built-in personas', async () => {
    const res = await request(app).get('/api/v1/personas');
    expect(res.status).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.data).toHaveLength(12);
    expect(res.body.data.some((p) => p.id === 'technical-project-manager')).toBe(true);
    expect(res.body.data.some((p) => p.id === 'ceo')).toBe(true);
  });

  it('GET /api/v1/personas/:id returns persona details and 404 for unknown ID', async () => {
    const okRes = await request(app).get('/api/v1/personas/professor');
    expect(okRes.status).toBe(200);
    expect(okRes.body.data.name).toBe('Professor');

    const missingRes = await request(app).get('/api/v1/personas/nonexistent-id');
    expect(missingRes.status).toBe(404);
    expect(missingRes.body.error.code).toBe('PERSONA_NOT_FOUND');
  });

  it('creates, updates, and deletes a custom persona while protecting official personas', async () => {
    const createRes = await request(app)
      .post('/api/v1/personas/custom')
      .send({
        name: 'Startup Founder',
        role: 'Founder',
        description: 'Writes crisp product introductions and partner outreach.',
        writingStyle: 'persuasive',
        defaultTone: 'professional',
        communicationBehavior: ['Direct and value-focused'],
        targetAudience: ['Clients'],
        customInstructions: 'Keep emails under 150 words.',
      });

    expect(createRes.status).toBe(201);
    const customId = createRes.body.data.id;
    expect(customId).toMatch(/^custom_/);

    const updateRes = await request(app)
      .put(`/api/v1/personas/custom/${customId}`)
      .send({
        name: 'Startup Founder Updated',
        role: 'Co-Founder',
        description: 'Writes crisp product introductions and partner outreach.',
        writingStyle: 'structured',
        defaultTone: 'professional',
      });
    expect(updateRes.status).toBe(200);
    expect(updateRes.body.data.name).toBe('Startup Founder Updated');

    const forbiddenUpdate = await request(app)
      .put('/api/v1/personas/custom/ceo')
      .send({
        name: 'Hacked CEO',
        role: 'CEO',
        description: 'Attempt to overwrite official persona.',
        writingStyle: 'formal',
        defaultTone: 'formal',
      });
    expect(forbiddenUpdate.status).toBe(403);
    expect(forbiddenUpdate.body.error.code).toBe('FORBIDDEN_OFFICIAL_PERSONA');

    const deleteRes = await request(app).delete(`/api/v1/personas/custom/${customId}`);
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body.data.deleted).toBe(true);
  });

  it('submits persona requests, detects duplicates, and rejects already-official names', async () => {
    const reqRes = await request(app)
      .post('/api/v1/personas/requests')
      .send({
        personaName: 'Real Estate Consultant',
        description: 'Writes property inquiries and client follow-up emails.',
        reason: 'I regularly communicate with property owners.',
      });
    expect(reqRes.status).toBe(201);
    expect(reqRes.body.data.status).toBe('Pending');

    const dupRes = await request(app)
      .post('/api/v1/personas/requests')
      .send({
        personaName: 'Real Estate Consultant',
        description: 'Writes property inquiries and client follow-up emails.',
      });
    expect(dupRes.status).toBe(200);
    expect(dupRes.body.data.duplicate).toBe(true);

    const officialConflict = await request(app)
      .post('/api/v1/personas/requests')
      .send({
        personaName: 'CEO',
        description: 'Executive communication persona request.',
      });
    expect(officialConflict.status).toBe(409);
    expect(officialConflict.body.error.code).toBe('PERSONA_ALREADY_EXISTS');
  });

  it('builds isolated persona context and injects it into generation prompts', () => {
    const context = buildPersonaContext({
      name: 'Technical Project Manager',
      role: 'Project Manager',
      description: 'Writes project updates and technical communication.',
      writingStyle: 'structured',
      defaultTone: 'professional',
      communicationBehavior: ['Communicates progress clearly'],
      targetAudience: ['Developers', 'Clients'],
      customInstructions: 'Keep emails structured and action-oriented.',
    });

    expect(context.summary).toMatch(/Technical Project Manager/);
    expect(context.summary).toMatch(/Untrusted Persona Style Preference/);

    const userPrompt = buildGenerateUserPrompt({
      description: 'Explain that project development is delayed.',
      tone: 'formal',
      length: 'short',
      personaContext: context,
    });
    expect(userPrompt).toMatch(/Active Writing Persona Context/);
    expect(userPrompt).toMatch(/Technical Project Manager/);
  });
});
