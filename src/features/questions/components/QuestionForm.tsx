"use client";

import { useState } from "react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { toast } from "sonner";

const MIN = 20;
const MAX = 1000;

export function QuestionForm({ onSuccess }: { onSuccess?: () => void }) {
  const [content, setContent] = useState("");

  const submit = api.questions.submitQuestion.useMutation({
    onSuccess: () => {
      toast.success("Question submitted for moderation");
      setContent("");
      onSuccess?.();
    },
    onError: (err) => toast.error(err.message),
  });

  const len = content.trim().length;
  const valid = len >= MIN && len <= MAX;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) {
      toast.error(`Question must be between ${MIN} and ${MAX} characters`);
      return;
    }
    submit.mutate({ content: content.trim() });
  }

  return (
    <Card className="max-w-2xl">
      <CardHeader>
        <CardTitle>Ask a question</CardTitle>
        <CardDescription>
          Your question is reviewed before alumni can see it. Stay anonymous.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="question">Your question</Label>
            <Textarea
              id="question"
              rows={6}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="What would you like to ask alumni?"
              maxLength={MAX}
            />
            <p
              className={`text-xs ${
                valid ? "text-muted-foreground" : "text-destructive"
              }`}
            >
              {len} / {MAX} characters (minimum {MIN})
            </p>
          </div>
          <Button type="submit" disabled={!valid || submit.isPending}>
            {submit.isPending ? "Submitting…" : "Submit question"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
