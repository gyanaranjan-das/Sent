import axios from 'axios';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/+$/, '') || 'http://localhost:5000/api/v1';

export class ApiError extends Error {
  constructor(message, status = 0, code = 'API_ERROR', details = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.code === 'ECONNABORTED') {
      return Promise.reject(
        new ApiError('Request timed out. Please try again.', 504, 'TIMEOUT')
      );
    }

    if (error.response) {
      const payload = error.response.data;
      const errorInfo = payload?.error || {};
      return Promise.reject(
        new ApiError(
          payload?.message || errorInfo.message || `Request failed with status ${error.response.status}`,
          error.response.status,
          errorInfo.code || 'REQUEST_FAILED',
          errorInfo.details || null
        )
      );
    }

    return Promise.reject(
      new ApiError(
        'Unable to connect to the SENT backend server. Make sure the API server is running.',
        0,
        'NETWORK_ERROR'
      )
    );
  }
);
