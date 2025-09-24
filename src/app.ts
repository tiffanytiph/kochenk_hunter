import express, { Application } from "express";
import { usersRouter } from "@/routes";
import { errorHandler } from "./middlewares/errorHandler.middleware";
import { kochenksRouter } from "./routes/kochenks.route";

const app: Application = express();

// mount JSON & URL-encoded parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// mount routes
app.use("/users", usersRouter);
app.use("/kochenks", kochenksRouter);

app.use(errorHandler);

export default app;
