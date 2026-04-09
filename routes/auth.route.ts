import express, { Router } from "express";
import { getAllCinema } from "../controller/cinema.controller";
import {
  deleteUsersController,
  getAllUsersController,
  getUsersController,
  registerController,
  updateUsersController,
} from "../controller/user.controller";
import validatorMiddleware from "../middlewares/validator.middleware";
import UserZod from "../interfaces/validators/users.zod";
import { login, register } from "../controller/auth.controller";

let router: Router = express.Router();
router.post("/register", validatorMiddleware(UserZod), register);
router.post("/login", validatorMiddleware(UserZod), login);

export default router;
