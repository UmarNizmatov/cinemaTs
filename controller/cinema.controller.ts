import { NextFunction, Request, Response } from "express";
import cinemaService from "../services/cinema.service.js";

let getAllCinema = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const allFilms = await cinemaService.getAllCinema();
    res.status(200).json({ message: "all films", data: allFilms });
  } catch (error) {
    next(error);
  }
};

let createCinema = async (
  req: Request<{}, {}, CinemaDTO>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const created_Movie = await cinemaService.createCinema(req.body);
    res
      .status(201)
      .json({ message: "Movie was succesfully created", data: created_Movie });
  } catch (error) {
    next(error);
  }
};
const getCinemaById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = req.params.id;
    const movie = await cinemaService.getCinemaById(id);
    return res.status(200).json({ message: "Movie with id " + id, movie });
  } catch (error) {
    next(error);
  }
};

const updateCinemaById = async (
  req: Request<{ id: string }, {}, Partial<Pick<CinemaDTO, "title" | "duration">>>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = req.params.id;
    const updatedMovie = await cinemaService.updateMovieById(id, req.body);
    return res
      .status(200)
      .json({ message: "Movie was succesfully updated", updatedMovie });
  } catch (error) {
    next(error);
  }
};

const deleteMovieById = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const id = req.params.id;
    await cinemaService.deleteMovieById(id);
    return res.status(200).json({
      message: "Movie was succesfully deleted",
    });
  } catch (error) {
    next(error);
  }
};

export {
  getAllCinema,
  createCinema,
  getCinemaById,
  updateCinemaById,
  deleteMovieById,
};
