"use client";

import { useState } from "react";
import Link from "next/link";
import { QuestionForm } from "@/features/questions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function AskPage() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <Card className="max-w-lg">
        <CardHeader>
          <CardTitle>Question submitted</CardTitle>
          <CardDescription>
            A moderator will review your question. You can track status on your
            dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/student/dashboard">Back to dashboard</Link>
          </Button>
          <Button onClick={() => setSubmitted(false)}>Ask another</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4 max-w-2xl">
      <h1 className="text-2xl font-bold">Ask a question</h1>
      <QuestionForm onSuccess={() => setSubmitted(true)} />
    </div>
  );
}
