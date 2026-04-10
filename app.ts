import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";

import cinemaRouter from "./routes/cinema.route.js";
import userRouter from "./routes/user.route.js";
import authRouter from "./routes/auth.route.js";
import authMiddleware from "./middlewares/auth.middleware.js";

const app = express();
app.use(express.json());

app.use("/api/v1/auth", authRouter);
app.use("/api/v1/cinema", authMiddleware, cinemaRouter);
app.use("/api/v1/users", authMiddleware, userRouter);

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  return res.status(err.message.startsWith("ZodError:") ? 400 : 404).json({
    status: "Failed",
    message: err.message,
  });
});

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from TypeScript + Express!");
});

export default app;
