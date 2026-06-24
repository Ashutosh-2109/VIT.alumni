import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/server/db";
import {
  getUserWithProfile,
  getStudentOnboardingStatus,
} from "@/features/auth";
import { StudentShell } from "@/components/layouts/StudentShell";

export default async function StudentAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const user = await getUserWithProfile(supabase, db);

  if (!user) {
    redirect("/login");
  }

  const status = await getStudentOnboardingStatus(user, db);
  if (status === "needs-profile") {
    redirect("/student/setup");
  }
  if (status === "needs-name") {
    redirect("/student/choose-name");
  }

  const studentProfile = await db.studentProfile.findUnique({ where: { userId: user.id } });
  const anonymousName = studentProfile?.anonymousName || "Anonymous Student";

  return <StudentShell anonymousName={anonymousName}>{children}</StudentShell>;
}
