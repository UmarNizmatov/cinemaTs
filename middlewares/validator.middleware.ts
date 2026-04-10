// User.parse(req.body);

import { NextFunction, Response, Request } from "express";
import { ZodError, z } from "zod";

let validatorMiddleware = (schema: z.ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      req.body = schema.parse(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const errorTexts = error.issues.map((issue) => issue.message).join("; ");
        return next(new Error("ZodError: " + errorTexts));
      }

      next(error);
    }
  };
};

export default validatorMiddleware;
