import jwt from "jsonwebtoken";
import env from "../config/envConfigs.js";

export const accessTokenGenerator = (userId) => {
  return jwt.sign({ id: userId }, env.jwtAccessKey, { expiresIn: "5m" });
};

export const refreshTokenGenerator = (userId) => {
  return jwt.sign({ id: userId }, env.jwtRefreshKey, { expiresIn: "30d" });
};
