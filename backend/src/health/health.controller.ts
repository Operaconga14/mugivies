import { type Request, type Response } from "express";

export class HealthController {
    constructor() { }

    servercheck = async (req: Request, res: Response) => {
        res.status(200).json({ message: 'Ok' })
    }
}