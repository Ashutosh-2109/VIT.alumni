import type { PrismaClient, User } from "@prisma/client";
import { Role } from "@prisma/client";
import type { SupabaseClient } from "@supabase/supabase-js";

export type StudentOnboardingStatus =
  | "needs-profile"
  | "needs-name"
  | "complete";

export async function getUserWithProfile(
  supabase: SupabaseClient,
  prisma: PrismaClient,
): Promise<User | null> {
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser?.email) {
    return null;
  }

  return prisma.user.findUnique({
    where: { email: authUser.email },
  });
}

export async function createUserRecord(
  userId: string,
  email: string,
  role: Role,
  prisma: PrismaClient,
): Promise<User> {
  return prisma.user.create({
    data: {
      id: userId,
      email,
      role,
    },
  });
}

export async function getStudentOnboardingStatus(
  user: User,
  prisma: PrismaClient,
): Promise<StudentOnboardingStatus> {
  const profile = await prisma.studentProfile.findUnique({
    where: { userId: user.id },
  });
  if (!profile) return "needs-profile";
  if (profile.anonymousName.startsWith("pending-")) return "needs-name";
  return "complete";
}

export async function ensureProfileComplete(
  user: User,
  prisma: PrismaClient,
): Promise<boolean> {
  if (user.role === Role.STUDENT) {
    const status = await getStudentOnboardingStatus(user, prisma);
    return status === "complete";
  }

  if (user.role === Role.ALUMNI) {
    const profile = await prisma.alumniProfile.findUnique({
      where: { userId: user.id },
    });
    return profile !== null;
  }

  if (user.role === Role.MODERATOR) {
    return true;
  }

  return false;
}

export function getPortalPath(role: Role): string {
  switch (role) {
    case Role.STUDENT:
      return "/student/dashboard";
    case Role.ALUMNI:
      return "/alumni/dashboard";
    case Role.MODERATOR:
      return "/moderator/queue";
    default:
      return "/login";
  }
}

export function getStudentSetupPath(status: StudentOnboardingStatus): string {
  if (status === "needs-profile") return "/student/setup";
  if (status === "needs-name") return "/student/choose-name";
  return "/student/dashboard";
}
