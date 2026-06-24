import { redirect } from "next/navigation";
import { Role } from "@prisma/client";
import { createClient } from "@/lib/supabase/server";
import { db } from "@/server/db";
import { getUserWithProfile } from "@/features/auth";

export default async function StudentRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const user = await getUserWithProfile(supabase, db);

  if (!user) {
    redirect("/login");
  }

  if (user.role !== Role.STUDENT) {
    redirect("/login");
  }

  return <>{children}</>;
}
