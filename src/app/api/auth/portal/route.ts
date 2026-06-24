import { NextResponse } from "next/server";
import { Role } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/server/db";
import {
  getUserWithProfile,
  getStudentSetupPath,
  getStudentOnboardingStatus,
} from "@/features/auth";

export async function GET() {
  const supabase = await createClient();

  // First check if we even have an authenticated Supabase user
  const {
    data: { user: authUser },
  } = await supabase.auth.getUser();

  if (!authUser) {
    return NextResponse.json({ path: "/login" });
  }

  // Look up the Prisma User record
  const user = await getUserWithProfile(supabase, db);

  if (!user) {
    // Auth user exists in Supabase but not in our database.
    // This means registration didn't complete — send them back to register.
    return NextResponse.json({ path: "/register" });
  }

  if (user.role === Role.STUDENT) {
    const status = await getStudentOnboardingStatus(user, db);
    return NextResponse.json({ path: getStudentSetupPath(status) });
  }

  if (user.role === Role.ALUMNI) {
    const profile = await db.alumniProfile.findUnique({
      where: { userId: user.id },
    });
    return NextResponse.json({
      path: profile ? "/alumni/dashboard" : "/alumni/setup",
    });
  }

  if (user.role === Role.MODERATOR) {
    return NextResponse.json({ path: "/moderator/queue" });
  }

  return NextResponse.json({ path: "/login" });
}

