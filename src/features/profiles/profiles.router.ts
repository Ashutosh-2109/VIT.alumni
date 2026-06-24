import { z } from "zod";
import { TRPCError } from "@trpc/server";
import {
  createTRPCRouter,
  protectedProcedure,
  studentProcedure,
  alumniProcedure,
} from "@/server/api/trpc";
import {
  createStudentProfile,
  createAlumniProfile,
  getStudentProfile,
  getAlumniProfile,
  getAllTags,
} from "./profiles.service";

export const profilesRouter = createTRPCRouter({
  createStudentProfile: studentProcedure()
    .input(
      z.object({
        displayName: z.string().min(1).max(100),
        degree: z.string().min(1).max(100),
        yearOfStudy: z.number().int().min(1).max(6),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const existing = await getStudentProfile(ctx.user.id, ctx.db);
      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Profile already exists",
        });
      }
      return createStudentProfile(ctx.user.id, input, ctx.db);
    }),

  createAlumniProfile: alumniProcedure()
    .input(
      z.object({
        displayName: z.string().min(1).max(100),
        company: z.string().min(1).max(100),
        jobTitle: z.string().min(1).max(100),
        graduationYear: z
          .number()
          .int()
          .min(1950)
          .max(new Date().getFullYear()),
        bio: z.string().max(500).optional(),
        tagNames: z.array(z.string().min(1).max(50)).min(1).max(10),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const existing = await getAlumniProfile(ctx.user.id, ctx.db);
      if (existing) {
        throw new TRPCError({
          code: "CONFLICT",
          message: "Profile already exists",
        });
      }
      return createAlumniProfile(ctx.user.id, input, ctx.db);
    }),

  getStudentProfile: protectedProcedure.query(async ({ ctx }) => {
    return getStudentProfile(ctx.user.id, ctx.db);
  }),

  getAlumniProfile: protectedProcedure.query(async ({ ctx }) => {
    return getAlumniProfile(ctx.user.id, ctx.db);
  }),

  getAllTags: protectedProcedure.query(async ({ ctx }) => {
    return getAllTags(ctx.db);
  }),
});
