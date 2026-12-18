import express  from "express";
import { healthRouter } from "./health.routes.js";
import { authRouter } from "./auth.routes.js";

export const apiRouter = express.Router();


apiRouter.use(healthRouter);
apiRouter.use("/auth", authRouter);