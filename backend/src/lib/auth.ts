import { betterAuth } from "better-auth";
import { database } from "../db/prisma.js";
import { prismaAdapter } from "@better-auth/prisma-adapter";
import { admin } from "better-auth/plugins";

const ALLOWED_ACCOUNT_TYPES = ["music_lover", "musician", "music_merchant"]


export const auth = betterAuth({
    database: prismaAdapter(database, { provider: 'postgresql' }),
    baseURL: process.env.BASE_URL,
    emailAndPassword: { enabled: true },
    user: {
        additionalFields: {
            accountType: {
                type: 'string',
                required: true,
                defaultValue: "music_lover",
                input: true
            }
        }
    },
    plugins: [admin({ defaultRole: "user" })],
    databaseHooks: {
        user: {
            create: {
                before: async (user) => {
                    const safeaccountType = typeof user.accountType === "string" && ALLOWED_ACCOUNT_TYPES.includes(user.accountType) ? user.accountType : "music_lover";

                    return {
                        data: {
                            ...user,
                            accountType: safeaccountType
                        }
                    }
                }
            }
        }
    }
});
