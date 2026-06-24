import { z } from "zod";
import { createTRPCRouter, moderatorProcedure } from "@/server/api/trpc";
import {
  getPendingQuestions,
  approveQuestion,
  rejectQuestion,
} from "./moderation.service";

export const moderationRouter = createTRPCRouter({
  getPendingQuestions: moderatorProcedure.query(async ({ ctx }) => {
    return getPendingQuestions(ctx.db);
  }),

  approveQuestion: moderatorProcedure
    .input(z.object({ questionId: z.string().min(1) }))
    .mutation(async ({ ctx, input }) => {
      return approveQuestion(input.questionId, ctx.user.id, ctx.db);
    }),

  rejectQuestion: moderatorProcedure
    .input(
      z.object({
        questionId: z.string().min(1),
        reason: z.string().min(10).max(500),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      return rejectQuestion(
        input.questionId,
        ctx.user.id,
        input.reason,
        ctx.db,
      );
    }),
});
