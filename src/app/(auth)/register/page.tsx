"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
type RegisterRole = "STUDENT" | "ALUMNI";
import { createClient } from "@/lib/supabase/client";
import { isUniversityEmail, UNIVERSITY_EMAIL_DOMAIN } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function RegisterPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<RegisterRole>("STUDENT");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!isUniversityEmail(email)) {
      toast.error(`Use your @${UNIVERSITY_EMAIL_DOMAIN} email`);
      return;
    }

    if (password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    // Step 1: Create user on server (uses Admin API — no email sent)
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });

    if (!res.ok) {
      const body = (await res.json()) as { error?: string };
      toast.error(body.error ?? "Could not create account");
      setLoading(false);
      return;
    }

    // Step 2: Sign in with the credentials (user is already confirmed)
    const supabase = createClient();
    const { error: signInError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (signInError) {
      toast.error(signInError.message);
      setLoading(false);
      return;
    }

    const portal = await fetch("/api/auth/portal");
    const { path } = (await portal.json()) as { path: string };
    router.push(path);
    router.refresh();
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-muted/30">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Create your account</CardTitle>
          <CardDescription>
            Join VIT.alumni with your @{UNIVERSITY_EMAIL_DOMAIN} email
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">University email</Label>
              <Input
                id="email"
                type="email"
                placeholder={`you@${UNIVERSITY_EMAIL_DOMAIN}`}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={8}
              />
            </div>
            <div className="space-y-2">
              <Label>I am a</Label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  className={cn(
                    "rounded-md border p-3 text-sm font-medium transition-colors",
                    role === "STUDENT" &&
                      "border-primary bg-primary/10 text-primary",
                  )}
                  onClick={() => setRole("STUDENT")}
                >
                  Student
                </button>
                <button
                  type="button"
                  className={cn(
                    "rounded-md border p-3 text-sm font-medium transition-colors",
                    role === "ALUMNI" &&
                      "border-primary bg-primary/10 text-primary",
                  )}
                  onClick={() => setRole("ALUMNI")}
                >
                  Alumni
                </button>
              </div>
            </div>
          </CardContent>
          <CardFooter className="flex flex-col gap-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Creating account…" : "Register"}
            </Button>
            <p className="text-sm text-muted-foreground text-center">
              Already have an account?{" "}
              <Link href="/login" className="text-primary hover:underline">
                Sign in
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
