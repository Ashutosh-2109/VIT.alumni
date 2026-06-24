import { initTRPC, TRPCError } from "@trpc/server";
import type { User } from "@prisma/client";
import { Role } from "@prisma/client";
import { db } from "@/server/db";
import { createClient } from "@/lib/supabase/server";
import { getUserWithProfile } from "@/features/auth";

export type TRPCContext = {
  db: typeof db;
  authUser: { id: string; email?: string } | null;
  user: User | null;
};

export const createTRPCContext = async (): Promise<TRPCContext> => {
  const supabase = await createClient();
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    return { db, authUser: null, user: null };
  }

  const user = await getUserWithProfile(supabase, db);

  return {
    db,
    authUser: { id: authUser.id, email: authUser.email },
    user,
  };
};

const t = initTRPC.context<TRPCContext>().create();

export const createTRPCRouter = t.router;
export const createCallerFactory = t.createCallerFactory;
export const baseProcedure = t.procedure;

const enforceAuth = t.middleware(({ ctx, next }) => {
  if (!ctx.authUser || !ctx.user) {
    throw new TRPCError({ code: "UNAUTHORIZED" });
  }
  return next({
    ctx: {
      authUser: ctx.authUser,
      user: ctx.user,
    },
  });
});

export const protectedProcedure = baseProcedure.use(enforceAuth);

const enforceModerator = t.middleware(({ ctx, next }) => {
  if (!ctx.user || ctx.user.role !== Role.MODERATOR) {
    throw new TRPCError({ code: "FORBIDDEN" });
  }
  return next({ ctx: { user: ctx.user } });
});

export const moderatorProcedure = protectedProcedure.use(enforceModerator);

export function studentProcedure() {
  return protectedProcedure.use(({ ctx, next }) => {
    if (ctx.user.role !== Role.STUDENT) {
      throw new TRPCError({ code: "FORBIDDEN", message: "Students only" });
    }
    return next({ ctx });
  });
}

export function alumniProcedure() {
  return protectedProcedure.use(({ ctx, next }) => {
    if (ctx.user.role !== Role.ALUMNI) {
      throw new TRPCError({ code: "FORBIDDEN", message: "Alumni only" });
    }
    return next({ ctx });
  });
}
