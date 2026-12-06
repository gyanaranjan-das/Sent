import { createApp } from '../src/app.js';

let appInstance;
let initError = null;

try {
  appInstance = createApp();
} catch (error) {
  initError = error;
  console.error('Failed to initialize Express app:', error);
}

export default function handler(req, res) {
  if (initError || !appInstance) {
    return res.status(500).json({
      success: false,
      message: 'Backend initialization failed',
      error: {
        code: 'INIT_ERROR',
        detail: initError?.message || 'Unknown initialization error',
      },
    });
  }
  return appInstance(req, res);
}
