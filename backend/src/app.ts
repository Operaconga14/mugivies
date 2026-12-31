import express, { Express } from "express";
import { toNodeHandler } from "better-auth/node";
import { auth } from './lib/auth.js';
import { healthRouter } from "./health/healt.routes.js";
import { authRouter } from "./auth/auth.routes.js";
import { userRouter } from "./user/user.route.js";

// Initialize express
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routers
app.use('/api/health', healthRouter())
app.use('/api/auth', authRouter())
app.use('/api/user', userRouter())


// Better auth
app.all('/api/auth/*splat', toNodeHandler(auth))



export default app;
// export app