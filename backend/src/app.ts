import express from "express";
import healthRouter from "./routes/health.routes.js";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";

const app = express();

app.all("/api/auth/*splat", toNodeHandler(auth))

app.use(express.json());
app.use("/api/health", healthRouter);

export default app;
