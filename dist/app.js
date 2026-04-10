import express from "express";
import cinemaRouter from "./routes/cinema.route.js";
import userRouter from "./routes/user.route.js";
import authRouter from "./routes/auth.route.js";
import authMiddleware from "./middlewares/auth.middleware.js";
var app = express();
app.use(express.json());
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/cinema", authMiddleware, cinemaRouter);
app.use("/api/v1/users", authMiddleware, userRouter);
app.use(function (err, req, res, next) {
    return res.status(err.message.startsWith("ZodError:") ? 400 : 404).json({
        status: "Failed",
        message: err.message,
    });
});
app.get("/", function (req, res) {
    res.send("Hello from TypeScript + Express!");
});
export default app;
