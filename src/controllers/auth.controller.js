import * as authService from "../services/auth.service.js";
import { successResponse } from "../utils/sendResponses.js";

export const create = async (req, res) => {
  const user = await authService.create(req.body);

  return successResponse(res, user, 201);
};
