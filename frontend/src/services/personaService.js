import { apiClient } from './apiClient.js';

export const personaService = {
  listOfficial() {
    return apiClient.get('/personas');
  },
  createCustom(payload) {
    return apiClient.post('/personas/custom', payload);
  },
  updateCustom(id, payload) {
    return apiClient.put(`/personas/custom/${id}`, payload);
  },
  deleteCustom(id) {
    return apiClient.delete(`/personas/custom/${id}`);
  },
  submitRequest(payload) {
    return apiClient.post('/personas/requests', payload);
  },
};
