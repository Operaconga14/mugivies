import { Request, Response } from "express";
import { UserService } from "./user.service.js";

export class UserController {
    constructor(private readonly userService: UserService) { }


    me = async (_req: Request, res: Response) => {
        try {
            const data = await this.userService.me(_req)

            return res.status(200).json({ message: "User retrieved successfully", data })
        } catch (error: any) {
            const status = error.status || 401;
            return res.status(status).json({ message: error.message || "Unauthorized" });
        }
    }
}