import "server-only";
import { PrismaClient } from "@prisma/client";

/**
 * One Prisma client for the whole app. In development, Next.js reloads
 * modules on every change, so the client is kept on globalThis to avoid
 * opening a new database connection each time.
 */
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export const db = globalForPrisma.prisma ?? new PrismaClient();

if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = db;
