import { dash } from "@better-auth/infra";
import { betterAuth } from "better-auth";


export const auth = betterAuth({
  baseURL: "http://localhost:3000/",
  plugins: [dash({
    apiKey: process.env.BETTER_AUTH_API_KEY
  })],
  emailAndPassword: { enabled: true }
});
