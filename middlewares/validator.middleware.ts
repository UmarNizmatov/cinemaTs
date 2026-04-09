// User.parse(req.body);

import { NextFunction, Response, Request } from "express";
import { z } from "zod";
let validatorMiddleware = (schema: z.ZodType) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      schema.parse(req.body);
      console.log("Zod typedan muvaffaqiyatli o'tdi");
      next();
    } catch (error) {
      let errorTexts = JSON.parse(error).reduce(
        (ak, val) => val.message + "  \n" + ak,
        "",
      );
      //   console.log(errorTexts);

      next(new Error("ZodError: " + errorTexts));
    }
  };
};

export default validatorMiddleware;
