import express, { Router } from "express";
import validatorMiddleware from "../middlewares/validator.middleware.js";
import {
  UserLoginZod,
  UserRegisterZod,
} from "../interfaces/validators/users.zod.js";
import { login, register } from "../controller/auth.controller.js";

let router: Router = express.Router();
router.post("/register", validatorMiddleware(UserRegisterZod), register);
router.post("/login", validatorMiddleware(UserLoginZod), login);

export default router;
