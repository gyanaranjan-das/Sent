import { apiClient } from './apiClient.js';

export const healthService = {
  checkHealth() {
    return apiClient.get('/health', { timeout: 5000 });
  },
};
