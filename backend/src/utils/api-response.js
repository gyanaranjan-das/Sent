export const sendSuccess = (
  res,
  statusCode,
  data = {},
  message = 'Operation completed successfully',
  meta = undefined
) => {
  const payload = {
    success: true,
    message,
    data,
  };
  if (meta) {
    payload.meta = meta;
  }
  return res.status(statusCode).json(payload);
};

export const sendError = (res, statusCode, code, message, details = undefined) => {
  const payload = {
    success: false,
    message,
    error: {
      code,
      details: details || [],
    },
  };
  return res.status(statusCode).json(payload);
};
