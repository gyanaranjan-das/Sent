let appInstance = null;
let initError = null;

export default async function handler(req, res) {
  if (!appInstance && !initError) {
    try {
      const { createApp } = await import('../src/app.js');
      appInstance = createApp();
    } catch (error) {
      initError = error;
      console.error('Failed to initialize Express app:', error);
    }
  }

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
