export const successResponse = (res, data, statusCode = 200) => {
  return res.status(statusCode).json({
    success: true,
    data,
  });
};

export const errorResponse = (
  res,
  message = "Internal server error",
  statusCode = 500,
  error = null,
) => {
  return res.status(statusCode).json({
    success: false,
    message,
    ...(error && { error }),
  });
};
