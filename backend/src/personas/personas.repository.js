import crypto from 'node:crypto';
import { OFFICIAL_PERSONAS, OFFICIAL_PERSONA_MAP } from './predefined/persona-library.js';

// In-memory prototype stores (keeps MVP database-free while supporting CRUD & request tracking)
const customPersonas = new Map();
const personaRequests = [];

export const personasRepository = {
  findAllOfficial() {
    return OFFICIAL_PERSONAS;
  },

  findOfficialById(id) {
    return OFFICIAL_PERSONA_MAP[id] || null;
  },

  findCustomById(id) {
    return customPersonas.get(id) || null;
  },

  findAnyById(id) {
    return this.findOfficialById(id) || this.findCustomById(id);
  },

  createCustom(personaData) {
    const id = `custom_${crypto.randomUUID().slice(0, 8)}`;
    const now = new Date().toISOString();
    const record = {
      ...personaData,
      id,
      isOfficial: false,
      createdAt: now,
      updatedAt: now,
    };
    customPersonas.set(id, record);
    return record;
  },

  updateCustom(id, personaData) {
    const existing = customPersonas.get(id);
    if (!existing) return null;
    const updated = {
      ...existing,
      ...personaData,
      id,
      isOfficial: false,
      updatedAt: new Date().toISOString(),
    };
    customPersonas.set(id, updated);
    return updated;
  },

  deleteCustom(id) {
    return customPersonas.delete(id);
  },

  findDuplicateRequest(personaName) {
    const normalized = personaName.trim().toLowerCase();
    return personaRequests.find((req) => req.personaName.trim().toLowerCase() === normalized) || null;
  },

  createRequest(requestData) {
    const id = `req_${crypto.randomUUID().slice(0, 8)}`;
    const record = {
      id,
      ...requestData,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    personaRequests.push(record);
    return record;
  },
};
