import express, { Router } from "express";
import {
  deleteUsersController,
  getAllUsersController,
  getUsersController,
  registerController,
  updateUsersController,
} from "../controller/user.controller.js";
import validatorMiddleware from "../middlewares/validator.middleware.js";
import {
  UserRegisterZod,
  UserUpdateZod,
} from "../interfaces/validators/users.zod.js";

let router: Router = express.Router();
router.post("/", validatorMiddleware(UserRegisterZod), registerController);
router.get("/", getAllUsersController);
router.get("/:id", getUsersController);
router.put("/:id", validatorMiddleware(UserUpdateZod), updateUsersController);
router.delete("/:id", deleteUsersController);

export default router;
