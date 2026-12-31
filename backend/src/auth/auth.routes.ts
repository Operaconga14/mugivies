import { Router } from "express";
import { AuthService } from "./auth.service.js";
import { AuthController } from "./auth.controller.js";


export function authRouter(): Router {
    const router = Router();
    const authService = new AuthService()
    const authController = new AuthController(authService)

    router.post('/register', authController.register)
    router.post('/signin', authController.login)
    return router
}