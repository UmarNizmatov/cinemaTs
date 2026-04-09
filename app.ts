import express, { type Request, type Response } from "express";

import cinemaRouter from "./routes/cinema.route";
import userRouter from "./routes/user.route";
import authRouter from "./routes/auth.route";

const app = express();
app.use(express.json());

app.use("/api/v1/cinema", cinemaRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/auth", authRouter);

app.use((err: Error, req: Request, res: Response, next) => {
  return res.status(err.message.startsWith("ZodError:") ? 400 : 404).json({
    status: "Failed",
    message: err.message,
  });
});

app.get("/", (req: Request, res: Response) => {
  res.send("Hello from TypeScript + Express!");
});

export default app;
