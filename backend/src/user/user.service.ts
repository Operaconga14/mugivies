import { Request } from "express";
import { auth } from "../lib/auth.js";
import { fromNodeHeaders } from "better-auth/node";

export class UserService {

    async me(_req: Request) {
        const session = await auth.api.getSession({
            headers: fromNodeHeaders(_req.headers)
        })

        if (!session) {
            const error: any = new Error("Unauthorized");
            error.status = 401;
            throw error;
        }

        return session.user
    }
}