import { NextResponse } from "next/server";
import { createClient as createAdminClient } from "@supabase/supabase-js";
import { z } from "zod";
import { Role } from "@prisma/client";
import { db } from "@/server/db";
import { env } from "@/env";
import { createUserRecord } from "@/features/auth";
import { isUniversityEmail } from "@/lib/constants";

const bodySchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  role: z.enum([Role.STUDENT, Role.ALUMNI]),
});

export async function POST(request: Request) {
  try {
    const body = bodySchema.parse(await request.json());

    // Validate university email on the server too
    if (!isUniversityEmail(body.email)) {
      return NextResponse.json(
        { error: "Only university emails are allowed" },
        { status: 400 },
      );
    }

    // Check if Prisma user already exists
    const existing = await db.user.findUnique({ where: { email: body.email } });
    if (existing) {
      return NextResponse.json(
        { error: "Account already exists" },
        { status: 409 },
      );
    }

    // Use Admin API (service role key) to create user — NO email sent, auto-confirmed
    const supabaseAdmin = createAdminClient(
      env.NEXT_PUBLIC_SUPABASE_URL,
      env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { autoRefreshToken: false, persistSession: false } },
    );

    const { data: authData, error: authError } =
      await supabaseAdmin.auth.admin.createUser({
        email: body.email,
        password: body.password,
        email_confirm: true, // Auto-confirm — no email sent
      });

    if (authError || !authData.user) {
      return NextResponse.json(
        { error: authError?.message ?? "Failed to create auth user" },
        { status: 500 },
      );
    }

    // Create Prisma user record
    await createUserRecord(authData.user.id, body.email, body.role, db);

    return NextResponse.json({ ok: true, userId: authData.user.id });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
