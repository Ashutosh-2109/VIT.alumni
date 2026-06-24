import "server-only";
import { createCallerFactory } from "@/server/api/trpc";
import { appRouter } from "@/server/api/root";

export const createCaller = createCallerFactory(appRouter);
