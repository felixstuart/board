import { handleAuth, handleLogin, handleCallback } from "@auth0/nextjs-auth0";
import { prisma } from "@/utils";

export const GET = handleAuth();
