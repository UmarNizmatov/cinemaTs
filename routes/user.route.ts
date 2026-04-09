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

let router: Router = express.Router();
router.post("/", validatorMiddleware(UserZod), registerController);
router.get("/", getAllUsersController);
router.get("/:id", getUsersController);
router.put("/:id", updateUsersController);
router.delete("/:id", deleteUsersController);

export default router;
