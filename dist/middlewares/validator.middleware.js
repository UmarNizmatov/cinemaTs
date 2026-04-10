// User.parse(req.body);
import { ZodError } from "zod";
var validatorMiddleware = function (schema) {
    return function (req, res, next) {
        try {
            req.body = schema.parse(req.body);
            next();
        }
        catch (error) {
            if (error instanceof ZodError) {
                var errorTexts = error.issues.map(function (issue) { return issue.message; }).join("; ");
                return next(new Error("ZodError: " + errorTexts));
            }
            next(error);
        }
    };
};
export default validatorMiddleware;
