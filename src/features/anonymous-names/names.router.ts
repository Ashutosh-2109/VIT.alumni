import { z } from "zod";
import { TRPCError } from "@trpc/server";
import { createTRPCRouter, studentProcedure } from "@/server/api/trpc";
import {
  generateOptions,
  isNameTaken,
} from "./names.service";

export const anonymousNamesRouter = createTRPCRouter({
  generateOptions: studentProcedure().query(async ({ ctx }) => {
    const options: string[] = [];
    let attempts = 0;

    while (options.length < 5 && attempts < 50) {
      const batch = generateOptions(5);
      for (const name of batch) {
        if (options.length >= 5) break;
        const taken = await isNameTaken(name, ctx.db);
        if (!taken && !options.includes(name)) {
          options.push(name);
        }
      }
      attempts++;
    }

    if (options.length < 5) {
      throw new TRPCError({
        code: "INTERNAL_SERVER_ERROR",
        message: "Could not generate enough unique names",
      });
    }

    return options;
  }),

  confirmName: studentProcedure()
    .input(z.object({ name: z.string().min(3).max(64) }))
    .mutation(async ({ ctx, input }) => {
      const taken = await isNameTaken(input.name, ctx.db);
      if (taken) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "This name is already taken",
        });
      }

      const profile = await ctx.db.studentProfile.findUnique({
        where: { userId: ctx.user.id },
      });

      if (!profile) {
        throw new TRPCError({
          code: "NOT_FOUND",
          message: "Student profile not found",
        });
      }

      return ctx.db.studentProfile.update({
        where: { userId: ctx.user.id },
        data: { anonymousName: input.name },
      });
    }),
});
