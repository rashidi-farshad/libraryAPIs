import * as userRepository from "../repositories/user.repository.js";
import argon2 from "argon2";
import appError from "../utils/appError.js";
import {
  accessTokenGenerator,
  refreshTokenGenerator,
} from "../utils/tokenGenerator.js";

export const create = async ({ name, username, email, password }) => {
  const existsUser = await userRepository.findUser(email, username);
  if (existsUser) {
    throw new appError("user already exists", 409);
  }

  const hashedPassword = await argon2.hash(password);

  const user = await userRepository.createUser({
    name,
    username,
    email,
    password: hashedPassword,
  });

  const accessToken = accessTokenGenerator(user.id);

  return {
    accessToken,
    user,
  };
};
