import { auth } from "../lib/auth.js";
import { LoginDto } from "./dto/login.dto.js";
import { RegisterDto } from "./dto/register.dto.js";

export class AuthService {
    constructor() { }

    async register(data: RegisterDto) {
        const { email, name, password, accountType } = data

        const response = await auth.api.signUpEmail({
            returnStatus: true,
            body: {
                email: email,
                name: name,
                password: password,
                accountType: accountType
            }
        });

        return response.response.user
    }

    async login(data: LoginDto) {
        const { email, password } = data

        const response = await auth.api.signInEmail({
            returnStatus: true,
            returnHeaders: true,
            body: {
                email: email,
                password: password
            }
        })

        return {
            token: response.response.token,
            data: response.response.user,
            headers: response.headers
        }
    }
}