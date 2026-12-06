import { ApiError } from '../utils/api-error.js';
import { personasRepository } from './personas.repository.js';
import { buildPersonaContext } from './utils/persona-context.builder.js';

export const createPersonasService = (repo = personasRepository) => ({
  listOfficialPersonas() {
    return repo.findAllOfficial();
  },

  getPersonaById(id) {
    const persona = repo.findAnyById(id);
    if (!persona) {
      throw new ApiError(404, 'PERSONA_NOT_FOUND', `Persona "${id}" was not found.`);
    }
    return persona;
  },

  createCustomPersona(data) {
    return repo.createCustom(data);
  },

  updateCustomPersona(id, data) {
    if (repo.findOfficialById(id)) {
      throw new ApiError(403, 'FORBIDDEN_OFFICIAL_PERSONA', 'Official SENT personas cannot be modified.');
    }
    const updated = repo.updateCustom(id, data);
    if (!updated) {
      throw new ApiError(404, 'PERSONA_NOT_FOUND', `Custom persona "${id}" was not found.`);
    }
    return updated;
  },

  deleteCustomPersona(id) {
    if (repo.findOfficialById(id)) {
      throw new ApiError(403, 'FORBIDDEN_OFFICIAL_PERSONA', 'Official SENT personas cannot be deleted.');
    }
    const deleted = repo.deleteCustom(id);
    if (!deleted) {
      throw new ApiError(404, 'PERSONA_NOT_FOUND', `Custom persona "${id}" was not found.`);
    }
    return { id, deleted: true };
  },

  submitPersonaRequest(data) {
    const officialMatch = repo
      .findAllOfficial()
      .find((p) => p.name.toLowerCase() === data.personaName.trim().toLowerCase());
    if (officialMatch) {
      throw new ApiError(
        409,
        'PERSONA_ALREADY_EXISTS',
        `"${officialMatch.name}" is already available in the official SENT Persona Library.`
      );
    }

    const duplicate = repo.findDuplicateRequest(data.personaName);
    if (duplicate) {
      return {
        ...duplicate,
        duplicate: true,
      };
    }

    return repo.createRequest(data);
  },

  resolvePersonaContext({ personaId, persona }) {
    if (personaId) {
      const found = repo.findAnyById(personaId);
      if (found) {
        return buildPersonaContext(found);
      }
    }
    if (persona) {
      return buildPersonaContext(persona);
    }
    return null;
  },
});

export const personasService = createPersonasService();
