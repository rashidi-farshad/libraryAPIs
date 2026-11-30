import { errorResponse } from "../utils/sendResponses.js";

const notFoundError = (req, res) => {
  return errorResponse(res, `Route not found: ${req.originalUrl}`, 404);
};
export default notFoundError;
