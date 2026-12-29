import { dash } from "@better-auth/infra";
import { betterAuth } from "better-auth";


export const auth = betterAuth({
  baseURL: "https://mugivies.vercel.app",
  plugins: [
    dash({
      apiKey: process.env.BETTER_AUTH_API_KEY,
      activityTracking: {
        enabled: true,
        updateInterval: 300000
      }
    })],
  emailAndPassword: { enabled: true }
});
