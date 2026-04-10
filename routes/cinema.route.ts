import express, { Router } from "express";
import {
  createCinema,
  deleteMovieById,
  getAllCinema,
  getCinemaById,
  updateCinemaById,
} from "../controller/cinema.controller.js";
import validatorMiddleware from "../middlewares/validator.middleware.js";
import {
  CinemaUpdateZod,
  CinemeCreateZod,
} from "../interfaces/validators/cinema.zod.js";

let router: Router = express.Router();
router.get("/", getAllCinema);
router.post("/", validatorMiddleware(CinemeCreateZod), createCinema);
router.get("/:id", getCinemaById);
router.put("/:id", validatorMiddleware(CinemaUpdateZod), updateCinemaById);
router.delete("/:id", deleteMovieById);
export default router;
