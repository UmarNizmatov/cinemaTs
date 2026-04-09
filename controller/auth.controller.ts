import { NextFunction, Response, Request } from "express";
import { pool } from "../config/db";
import User from "../interfaces/validators/users.zod";
import userService from "../services/user.service";
import passwordWork from "../utilities/bcrypt";
import jwt from "jsonwebtoken";
let register = async (
  req: Request<{}, {}, Pick<UserCreateDTO, "email" | "password">>,
  res: Response,
  next: NextFunction,
) => {
  try {
    let body = req.body;
    let hashpass = passwordWork.hash(body.password);
    let user = await userService.addUsers("users", body.email, hashpass);
    res.json({
      status: "Succes",
      users: user,
    });
  } catch (error) {
    next(error);
  }
};

let login = async (
  req: Request<{}, {}, Pick<UserCreateDTO, "email" | "password">>,
  res: Response,
  next: NextFunction,
) => {
  try {
    let body = req.body;

    let user = await userService.findByEmail(body.email);
    if (!user) throw new Error("User is not found");
    let hashpass = passwordWork.compare(user.password, body.password);
    if (!hashpass) throw new Error("passowrd or email is wrong");

    let token = jwt.sign({ id: user.id }, "Secret key fro jwt", {
      expiresIn: 15 * 60,
    });
    res.json({
      status: "Succes",
      token: token,
    });
  } catch (error) {
    next(error);
  }
};

export { register, login };
