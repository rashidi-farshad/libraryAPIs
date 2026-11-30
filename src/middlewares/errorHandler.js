import { errorResponse } from "../utils/sendResponses.js";

const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err.code === "23505") {
    return errorResponse(res, "this value already exists", 409);
  }
  const statusCode = err.statusCode || 500;
  const message = statusCode === 500 ? "Internal server error" : err.message;

  return errorResponse(res, message, statusCode);
};
export default errorHandler;
