import express, { Router } from "express";
import { getAllCinema } from "../controller/cinema.controller";

let router: Router = express.Router();
router.get("/", getAllCinema);

export default router;
