import jwt from "jsonwebtoken";
var authMiddleware = function (req, res, next) {
    try {
        var authorization = req.headers.authorization;
        if (!authorization) {
            return res.status(401).json({
                status: "Failed",
                message: "Authorization header is required",
            });
        }
        var _a = authorization.split(" "), scheme = _a[0], token = _a[1];
        if (scheme !== "Bearer" || !token) {
            return res.status(401).json({
                status: "Failed",
                message: "Authorization header must use Bearer token",
            });
        }
        var tokenSecret = process.env.JWT_SECRET || "Secret key fro jwt";
        jwt.verify(token, tokenSecret);
        next();
    }
    catch (error) {
        return res.status(401).json({
            status: "Failed",
            message: error instanceof Error ? error.message : "Invalid token",
        });
    }
};
export default authMiddleware;
