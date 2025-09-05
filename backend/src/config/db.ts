// Storing config settings like database connection, env varaibles, etc.
import { PrismaClient } from "@prisma/client";
export const prisma = new PrismaClient();