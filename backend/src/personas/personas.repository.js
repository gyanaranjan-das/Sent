import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { env } from '../config/env.js';
import { OFFICIAL_PERSONAS, OFFICIAL_PERSONA_MAP } from './predefined/persona-library.js';

const DATA_DIR = process.env.VERCEL
  ? '/tmp/sent-data'
  : path.resolve(process.cwd(), 'data');
const REQUESTS_FILE = path.join(DATA_DIR, 'persona-requests.json');

const customPersonas = new Map();
const inMemoryRequests = [];

const readPersistedRequests = () => {
  if (env.nodeEnv === 'test') return inMemoryRequests;
  try {
    if (!fs.existsSync(REQUESTS_FILE)) return [];
    const raw = fs.readFileSync(REQUESTS_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const writePersistedRequests = (requests) => {
  if (env.nodeEnv === 'test') return;
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
    fs.writeFileSync(REQUESTS_FILE, JSON.stringify(requests, null, 2), 'utf8');
  } catch {
    // Ignore disk write errors gracefully
  }
};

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
    const requests = readPersistedRequests();
    return requests.find((req) => req.personaName.trim().toLowerCase() === normalized) || null;
  },

  createRequest(requestData) {
    const id = `req_${crypto.randomUUID().slice(0, 8)}`;
    const record = {
      id,
      ...requestData,
      status: 'Pending',
      createdAt: new Date().toISOString(),
    };
    if (env.nodeEnv === 'test') {
      inMemoryRequests.push(record);
    } else {
      const requests = readPersistedRequests();
      requests.push(record);
      writePersistedRequests(requests);
    }
    return record;
  },
};
