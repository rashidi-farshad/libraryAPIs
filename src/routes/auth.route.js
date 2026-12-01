import * as authController from "../controllers/auth.controller.js";
import validator from "../middlewares/validator.js";
import { registerValidation } from "../validators/auth.validation.js";
import express from "express";
const router = express.Router();

router.post("/register", validator(registerValidation), authController.create);

export default router;
