import * as authController from "../controllers/auth.controller.js";
import validator from "../middlewares/validator.js";
import { registerValidation } from "../validators/auth.validation.js";
import express from "express";
const router = express.Router();

router.post("/register", validator(registerValidation), authController.create);
router.post("/login", validator(registerValidation), authController.login);
router.post("/refresh", validator(registerValidation), authController.refresh);
router.post("/me", validator(registerValidation), authController.getMe);
router.post("/logout", validator(registerValidation), authController.logOut);

export default router;
