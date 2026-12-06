import { sendSuccess } from '../utils/api-response.js';
import { asyncHandler } from '../utils/async-handler.js';
import { logger } from '../utils/logger.js';
import { personasService } from './personas.service.js';

export const createPersonasController = (service = personasService) => ({
  listOfficial: asyncHandler(async (_req, res) => {
    const personas = service.listOfficialPersonas();
    return sendSuccess(res, 200, personas, 'Official personas retrieved');
  }),

  getById: asyncHandler(async (req, res) => {
    const persona = service.getPersonaById(req.params.id);
    return sendSuccess(res, 200, persona, 'Persona retrieved');
  }),

  createCustom: asyncHandler(async (req, res) => {
    const created = service.createCustomPersona(req.validatedBody);
    logger.info('Created custom persona', { personaId: created.id });
    return sendSuccess(res, 201, created, 'Custom persona created');
  }),

  updateCustom: asyncHandler(async (req, res) => {
    const updated = service.updateCustomPersona(req.params.id, req.validatedBody);
    logger.info('Updated custom persona', { personaId: updated.id });
    return sendSuccess(res, 200, updated, 'Custom persona updated');
  }),

  deleteCustom: asyncHandler(async (req, res) => {
    const result = service.deleteCustomPersona(req.params.id);
    logger.info('Deleted custom persona', { personaId: result.id });
    return sendSuccess(res, 200, result, 'Custom persona deleted');
  }),

  submitRequest: asyncHandler(async (req, res) => {
    const record = service.submitPersonaRequest(req.validatedBody);
    logger.info('Submitted persona request', { requestId: record.id, status: record.status });
    return sendSuccess(
      res,
      record.duplicate ? 200 : 201,
      record,
      record.duplicate
        ? 'A request for this persona is already pending review'
        : 'Persona request submitted for review'
    );
  }),
});

export const personasController = createPersonasController();
