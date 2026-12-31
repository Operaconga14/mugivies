import { Router } from "express";
import { UserService } from "./user.service.js";
import { UserController } from "./user.controller.js";

export function userRouter(): Router {
    const router = Router()
    const userService = new UserService()
    const userController = new UserController(userService)

    router.get('/me', userController.me)

    return router
}