import { Router } from "express"
import { HealthController } from "./health.controller.js"

export function healthRouter(): Router {
    const router = Router()
    const healthController = new HealthController()

    router.get('/server', healthController.servercheck)

    return router
}