import { createTRPCRouter } from "@/server/api/trpc";
import { questionsRouter } from "@/features/questions/questions.router";
import { moderationRouter } from "@/features/moderation/moderation.router";
import { profilesRouter } from "@/features/profiles/profiles.router";
import { anonymousNamesRouter } from "@/features/anonymous-names/names.router";

export const appRouter = createTRPCRouter({
  questions: questionsRouter,
  moderation: moderationRouter,
  profiles: profilesRouter,
  anonymousNames: anonymousNamesRouter,
});

export type AppRouter = typeof appRouter;
