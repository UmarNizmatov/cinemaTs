import { NextFunction, Response, Request } from "express";
import userService from "../services/user.service.js";
import passwordWork from "../utilities/bcrypt.js";
import jwt from "jsonwebtoken";

let register = async (
  req: Request<{}, {}, UserCreateDTO>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const body = req.body;
    const hashpass = passwordWork.hash(body.password);
    const user = await userService.addUsers(body.name, body.email, hashpass);
    res.json({
      status: "Succes",
      user,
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
    const body = req.body;

    const user = await userService.findByEmail(body.email);
    if (!user) throw new Error("User is not found");
    const hashpass = passwordWork.compare(user.password, body.password);
    if (!hashpass) throw new Error("passowrd or email is wrong");

    const tokenSecret = process.env.JWT_SECRET || "Secret key fro jwt";
    const token = jwt.sign({ id: user.id }, tokenSecret, { expiresIn: "15m" });
    res.json({
      status: "Succes",
      accessToken: token,
    });
  } catch (error) {
    next(error);
  }
};

export { register, login };
