import { NextFunction, Request, Response } from "express";
import { pool } from "../config/db";

let getAllCinema = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let allFilms = await pool.query("SELECT * from films;");
    res.status(200).json({ message: "all films", data: allFilms.rows });
  } catch (error) {
    next(error);
  }
};

let createCinema = async (req: Request, res: Response, next: NextFunction) => {
  try {
    let allFilms = await pool.query("SELECT * from films;");
    res.status(200).json({ message: "all films", data: allFilms.rows });
  } catch (error) {
    next(error);
  }
};

export { getAllCinema };
