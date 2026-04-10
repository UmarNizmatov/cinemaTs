import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const authorization = req.headers.authorization;

    if (!authorization) {
      return res.status(401).json({
        status: "Failed",
        message: "Authorization header is required",
      });
    }

    const [scheme, token] = authorization.split(" ");

    if (scheme !== "Bearer" || !token) {
      return res.status(401).json({
        status: "Failed",
        message: "Authorization header must use Bearer token",
      });
    }

    const tokenSecret = process.env.JWT_SECRET || "Secret key fro jwt";
    jwt.verify(token, tokenSecret);

    next();
  } catch (error) {
    return res.status(401).json({
      status: "Failed",
      message: error instanceof Error ? error.message : "Invalid token",
    });
  }
};

export default authMiddleware;
