import { NextFunction, Response, Request } from "express";
import { pool } from "../config/db";
import User from "../interfaces/validators/users.zod";
import userService from "../services/user.service";

let registerController = async (
  req: Request<{}, {}, UserCreateDTO>,
  res: Response,
  next: NextFunction,
) => {
  try {
    let body = req.body;
    let user = await userService.addUsers(body.name, body.email, body.password);
    res.json({
      status: "Succes",
      users: user,
    });
  } catch (error) {
    next(error);
  }
};

let getAllUsersController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    let user = await userService.getAllUsers();
    res.json({
      status: "Succes",
      users: user,
    });
  } catch (error) {
    next(error);
  }
};
let getUsersController = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  try {
    let user = await userService.getUser(req.params.id);
    res.json({
      status: "Succes",
      users: user,
    });
  } catch (error) {
    next(error);
  }
};

let updateUsersController = async (
  req: Request<{ id: string }, {}, Pick<UserCreateDTO, "name" | "email">>,
  res: Response,
  next: NextFunction,
) => {
  let body = req.body;
  try {
    let user = await userService.updateUser(
      body.name,
      body.email,
      req.params.id,
    );
    res.json({
      status: "Succes",
      users: user,
    });
  } catch (error) {
    next(error);
  }
};

let deleteUsersController = async (
  req: Request<{ id: string }>,
  res: Response,
  next: NextFunction,
) => {
  let body = req.body;
  try {
    let user = await userService.deleteUser(req.params.id);
    res.json({
      status: "Succes",
      users: user,
    });
  } catch (error) {
    next(error);
  }
};

export {
  registerController,
  getAllUsersController,
  getUsersController,
  updateUsersController,
  deleteUsersController,
};
