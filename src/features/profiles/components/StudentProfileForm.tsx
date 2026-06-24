"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";

export function StudentProfileForm() {
  const router = useRouter();
  const [displayName, setDisplayName] = useState("");
  const [degree, setDegree] = useState("");
  const [yearOfStudy, setYearOfStudy] = useState(1);

  const createProfile = api.profiles.createStudentProfile.useMutation({
    onSuccess: () => {
      toast.success("Profile saved");
      router.push("/student/choose-name");
      router.refresh();
    },
    onError: (err) => toast.error(err.message),
  });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    createProfile.mutate({ displayName, degree, yearOfStudy });
  }

  return (
    <Card className="max-w-lg mx-auto">
      <CardHeader>
        <CardTitle>Student profile</CardTitle>
        <CardDescription>
          Your real name stays private. You will pick an anonymous name next.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="displayName">Display name (private)</Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="degree">Degree / programme</Label>
            <Input
              id="degree"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="year">Year of study</Label>
            <select
              id="year"
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              value={yearOfStudy}
              onChange={(e) => setYearOfStudy(Number(e.target.value))}
            >
              {[1, 2, 3, 4, 5, 6].map((y) => (
                <option key={y} value={y}>
                  Year {y}
                </option>
              ))}
            </select>
          </div>
          <Button type="submit" disabled={createProfile.isPending}>
            Continue
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
