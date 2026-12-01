import * as authService from "../services/auth.service.js";
import { successResponse } from "../utils/sendResponses.js";

export const create = async (req, res) => {
  const user = await authService.create(req.body);

  return successResponse(res, user, 201);
};
export const login = async (req, res) => {};

export const refresh = async (req, res) => {};

export const getMe = async (req, res) => {};

export const logOut = async (req, res) => {};
