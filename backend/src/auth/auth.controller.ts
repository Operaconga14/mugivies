import { Request, Response } from "express";
import { AuthService } from "./auth.service.js";
import { RegisterDto } from "./dto/register.dto.js";
import { LoginDto } from "./dto/login.dto.js";

export class AuthController {

    constructor(private readonly authService: AuthService) { }

    register = async (_req: Request, res: Response) => {
        const data = await this.authService.register(_req.body as RegisterDto)
        res.status(200).json({ message: 'Registration successful', data })
    }

    login = async (_req: Request, res: Response) => {
        const resp = await this.authService.login(_req.body as LoginDto);

        if (resp.headers) {
            resp.headers.forEach((value, key) => {
                res.setHeader(key, value);
            });
        }

        res.status(200).json({ message: 'Login successful', token: resp.token, data: resp.data })
    }
}