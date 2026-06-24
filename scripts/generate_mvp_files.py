#!/usr/bin/env python3
"""Generate VIT.alumni MVP source files. Uses MOTIONDIV placeholders, then normalizes to div."""

from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

FILES: dict[str, str] = {
    "src/features/profiles/components/StudentProfileForm.tsx": '''"use client";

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
          <MOTIONDIV className="space-y-2">
            <Label htmlFor="displayName">Display name (private)</Label>
            <Input
              id="displayName"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              required
            />
          </MOTIONDIVEND>
          <MOTIONDIV className="space-y-2">
            <Label htmlFor="degree">Degree / programme</Label>
            <Input
              id="degree"
              value={degree}
              onChange={(e) => setDegree(e.target.value)}
              required
            />
          </MOTIONDIVEND>
          <MOTIONDIV className="space-y-2">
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
          </MOTIONDIVEND>
          <Button type="submit" disabled={createProfile.isPending}>
            Continue
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
''',
    "src/features/questions/components/QuestionCard.tsx": '''"use client";

import { QuestionStatus } from "@prisma/client";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export type QuestionCardAnswer = {
  id: string;
  content: string;
  createdAt: Date | string;
  alumni: {
    displayName: string;
    tags: { id: string; name: string }[];
  };
};

export type QuestionCardData = {
  id: string;
  content: string;
  createdAt: Date | string;
  status?: QuestionStatus;
  rejectionReason?: string | null;
  student: { anonymousName: string };
  answers: QuestionCardAnswer[];
};

function formatDate(value: Date | string) {
  const d = typeof value === "string" ? new Date(value) : value;
  return d.toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function statusVariant(
  status: QuestionStatus,
): "warning" | "success" | "destructive" {
  switch (status) {
    case QuestionStatus.PENDING:
      return "warning";
    case QuestionStatus.APPROVED:
      return "success";
    case QuestionStatus.REJECTED:
      return "destructive";
    default:
      return "warning";
  }
}

export function QuestionCard({
  question,
  showStatus = false,
}: {
  question: QuestionCardData;
  showStatus?: boolean;
}) {
  return (
    <Card>
      <CardHeader className="pb-2">
        <MOTIONDIV className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base font-medium">
            {question.student.anonymousName}
          </CardTitle>
          <MOTIONDIV className="flex items-center gap-2">
            <CardDescription>{formatDate(question.createdAt)}</CardDescription>
            {showStatus && question.status && (
              <Badge variant={statusVariant(question.status)}>
                {question.status.toLowerCase()}
              </Badge>
            )}
          </MOTIONDIVEND>
        </MOTIONDIVEND>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-sm whitespace-pre-wrap">{question.content}</p>
        {question.status === QuestionStatus.REJECTED &&
          question.rejectionReason && (
            <p className="text-sm text-destructive">
              Rejection reason: {question.rejectionReason}
            </p>
          )}
        <p className="text-xs text-muted-foreground">
          {question.answers.length}{" "}
          {question.answers.length === 1 ? "answer" : "answers"}
        </p>
        {question.answers.length > 0 && (
          <MOTIONDIV className="space-y-3 border-t pt-4">
            {question.answers.map((answer) => (
              <MOTIONDIV key={answer.id} className="rounded-lg bg-muted/50 p-3">
                <p className="text-sm font-medium">{answer.alumni.displayName}</p>
                <MOTIONDIV className="flex flex-wrap gap-1 my-1">
                  {answer.alumni.tags.map((tag) => (
                    <Badge key={tag.id} variant="outline">
                      {tag.name}
                    </Badge>
                  ))}
                </MOTIONDIVEND>
                <p className="text-xs text-muted-foreground mb-1">
                  {formatDate(answer.createdAt)}
                </p>
                <p className="text-sm whitespace-pre-wrap">{answer.content}</p>
              </MOTIONDIVEND>
            ))}
          </MOTIONDIVEND>
        )}
      </CardContent>
    </Card>
  );
}
''',
    "src/features/questions/components/QuestionForm.tsx": '''"use client";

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
          <MOTIONDIV className="space-y-2">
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
          </MOTIONDIVEND>
          <Button type="submit" disabled={!valid || submit.isPending}>
            {submit.isPending ? "Submitting…" : "Submit question"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
''',
    "src/features/questions/components/AnswerForm.tsx": '''"use client";

import { useState } from "react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const MIN = 10;
const MAX = 2000;

export function AnswerForm({ questionId }: { questionId: string }) {
  const [content, setContent] = useState("");
  const utils = api.useUtils();

  const post = api.questions.postAnswer.useMutation({
    onSuccess: () => {
      toast.success("Answer posted");
      setContent("");
      void utils.questions.getApprovedQuestions.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const len = content.trim().length;
  const valid = len >= MIN && len <= MAX;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!valid) return;
    post.mutate({ questionId, content: content.trim() });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 mt-4 border-t pt-4">
      <MOTIONDIV className="space-y-2">
        <Label htmlFor={`answer-${questionId}`}>Your answer</Label>
        <Textarea
          id={`answer-${questionId}`}
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Share your experience or advice…"
          maxLength={MAX}
        />
        <p className="text-xs text-muted-foreground">
          {len} / {MAX} (min {MIN})
        </p>
      </MOTIONDIVEND>
      <Button type="submit" size="sm" disabled={!valid || post.isPending}>
        {post.isPending ? "Posting…" : "Post answer"}
      </Button>
    </form>
  );
}
''',
    "src/features/moderation/components/ModerationQueue.tsx": '''"use client";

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
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

export function ModerationQueue() {
  const utils = api.useUtils();
  const { data: pending, isLoading } =
    api.moderation.getPendingQuestions.useQuery();
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [reason, setReason] = useState("");

  const approve = api.moderation.approveQuestion.useMutation({
    onSuccess: () => {
      toast.success("Question approved");
      void utils.moderation.getPendingQuestions.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  const reject = api.moderation.rejectQuestion.useMutation({
    onSuccess: () => {
      toast.success("Question rejected");
      setRejectingId(null);
      setReason("");
      void utils.moderation.getPendingQuestions.invalidate();
    },
    onError: (err) => toast.error(err.message),
  });

  if (isLoading) {
    return <p className="text-muted-foreground">Loading queue…</p>;
  }

  if (!pending?.length) {
    return (
      <Card>
        <CardContent className="pt-6">
          <p className="text-muted-foreground">No pending questions.</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <MOTIONDIV className="space-y-4">
      {pending.map((q) => (
        <Card key={q.id}>
          <CardHeader>
            <MOTIONDIV className="flex flex-wrap items-center gap-2">
              <CardTitle className="text-base">{q.student.anonymousName}</CardTitle>
              <Badge variant="warning">pending</Badge>
              <CardDescription>
                {new Date(q.createdAt).toLocaleString()}
              </CardDescription>
            </MOTIONDIVEND>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm whitespace-pre-wrap">{q.content}</p>
            {rejectingId === q.id ? (
              <MOTIONDIV className="space-y-2">
                <Label htmlFor={`reason-${q.id}`}>Rejection reason</Label>
                <Textarea
                  id={`reason-${q.id}`}
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="At least 10 characters"
                />
                <MOTIONDIV className="flex gap-2">
                  <Button
                    variant="destructive"
                    size="sm"
                    disabled={
                      reason.trim().length < 10 || reject.isPending
                    }
                    onClick={() =>
                      reject.mutate({
                        questionId: q.id,
                        reason: reason.trim(),
                      })
                    }
                  >
                    Confirm reject
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setRejectingId(null);
                      setReason("");
                    }}
                  >
                    Cancel
                  </Button>
                </MOTIONDIVEND>
              </MOTIONDIVEND>
            ) : (
              <MOTIONDIV className="flex gap-2">
                <Button
                  size="sm"
                  onClick={() => approve.mutate({ questionId: q.id })}
                  disabled={approve.isPending}
                >
                  Approve
                </Button>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setRejectingId(q.id)}
                >
                  Reject
                </Button>
              </MOTIONDIVEND>
            )}
          </CardContent>
        </Card>
      ))}
    </MOTIONDIVEND>
  );
}
''',
    "src/app/(student)/setup/page.tsx": '''import { StudentProfileForm } from "@/features/profiles";

export default function StudentSetupPage() {
  return (
    <MOTIONDIV className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <StudentProfileForm />
    </MOTIONDIVEND>
  );
}
''',
    "src/app/(student)/choose-name/page.tsx": '''"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export default function ChooseNamePage() {
  const router = useRouter();
  const { data: options, isLoading, refetch, isFetching } =
    api.anonymousNames.generateOptions.useQuery();
  const [selected, setSelected] = useState<string | null>(null);

  const confirm = api.anonymousNames.confirmName.useMutation({
    onSuccess: () => {
      toast.success("Anonymous name confirmed");
      router.push("/student/dashboard");
      router.refresh();
    },
    onError: (err) => toast.error(err.message),
  });

  function handleConfirm() {
    if (!selected) {
      toast.error("Pick a name first");
      return;
    }
    confirm.mutate({ name: selected });
  }

  return (
    <MOTIONDIV className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <Card className="w-full max-w-lg">
        <CardHeader>
          <CardTitle>Choose your anonymous name</CardTitle>
          <CardDescription>
            This is how you appear on the public board. Pick one or generate new
            options.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
            <p className="text-sm text-muted-foreground">Loading names…</p>
          ) : (
            <MOTIONDIV className="grid gap-2">
              {options?.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setSelected(name)}
                  className={cn(
                    "rounded-lg border px-4 py-3 text-left text-sm font-medium transition-colors hover:bg-accent",
                    selected === name && "border-primary bg-accent",
                  )}
                >
                  {name}
                </button>
              ))}
            </MOTIONDIVEND>
          )}
          <MOTIONDIV className="flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              onClick={() => refetch()}
              disabled={isFetching}
            >
              {isFetching ? "Generating…" : "Generate new names"}
            </Button>
            <Button
              type="button"
              onClick={handleConfirm}
              disabled={!selected || confirm.isPending}
            >
              {confirm.isPending ? "Confirming…" : "Confirm name"}
            </Button>
          </MOTIONDIVEND>
        </CardContent>
      </Card>
    </MOTIONDIVEND>
  );
}
''',
    "src/app/(student)/(app)/dashboard/page.tsx": '''import Link from "next/link";
import { QuestionStatus } from "@prisma/client";
import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

function statusVariant(
  status: QuestionStatus,
): "warning" | "success" | "destructive" {
  switch (status) {
    case QuestionStatus.PENDING:
      return "warning";
    case QuestionStatus.APPROVED:
      return "success";
    case QuestionStatus.REJECTED:
      return "destructive";
    default:
      return "warning";
  }
}

export default async function StudentDashboardPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const profile = await caller.profiles.getStudentProfile();
  const questions = await caller.questions.getMyQuestions();

  return (
    <MOTIONDIV className="space-y-6 max-w-3xl">
      <MOTIONDIV>
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <p className="text-muted-foreground">
          Signed in as{" "}
          <span className="font-medium text-foreground">
            {profile?.anonymousName ?? "…"}
          </span>
        </p>
      </MOTIONDIVEND>
      <MOTIONDIV className="flex gap-2">
        <Button asChild>
          <Link href="/student/ask">Ask a question</Link>
        </Button>
      </MOTIONDIVEND>
      <MOTIONDIV className="space-y-3">
        <h2 className="text-lg font-semibold">Your questions</h2>
        {questions.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground">
                You have not asked any questions yet.
              </p>
            </CardContent>
          </Card>
        ) : (
          questions.map((q) => (
            <Card key={q.id}>
              <CardHeader className="pb-2">
                <MOTIONDIV className="flex items-center justify-between gap-2">
                  <CardDescription>
                    {new Date(q.createdAt).toLocaleDateString()}
                  </CardDescription>
                  <Badge variant={statusVariant(q.status)}>
                    {q.status.toLowerCase()}
                  </Badge>
                </MOTIONDIVEND>
              </CardHeader>
              <CardContent>
                <p className="text-sm whitespace-pre-wrap">{q.content}</p>
                <p className="text-xs text-muted-foreground mt-2">
                  {q.answers.length}{" "}
                  {q.answers.length === 1 ? "answer" : "answers"}
                </p>
                {q.status === QuestionStatus.REJECTED && q.rejectionReason && (
                  <p className="text-sm text-destructive mt-2">
                    {q.rejectionReason}
                  </p>
                )}
              </CardContent>
            </Card>
          ))
        )}
      </MOTIONDIVEND>
    </MOTIONDIVEND>
  );
}
''',
    "src/app/(student)/(app)/ask/page.tsx": '''"use client";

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
    <MOTIONDIV className="space-y-4 max-w-2xl">
      <h1 className="text-2xl font-bold">Ask a question</h1>
      <QuestionForm onSuccess={() => setSubmitted(true)} />
    </MOTIONDIVEND>
  );
}
''',
    "src/app/(alumni)/setup/page.tsx": '''import { AlumniProfileForm } from "@/features/profiles";

export default function AlumniSetupPage() {
  return (
    <MOTIONDIV className="min-h-screen flex items-center justify-center p-6 bg-muted/30">
      <AlumniProfileForm />
    </MOTIONDIVEND>
  );
}
''',
    "src/app/(alumni)/(app)/dashboard/page.tsx": '''import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { db } from "@/server/db";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default async function AlumniDashboardPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const profile = await caller.profiles.getAlumniProfile();

  const answerCount = profile
    ? await db.answer.count({ where: { alumniId: profile.id } })
    : 0;

  return (
    <MOTIONDIV className="space-y-6 max-w-2xl">
      <MOTIONDIV>
        <h1 className="text-2xl font-bold">
          Welcome{profile ? `, ${profile.displayName}` : ""}
        </h1>
        <p className="text-muted-foreground">
          {profile?.jobTitle} at {profile?.company}
        </p>
      </MOTIONDIVEND>
      <Card>
        <CardHeader>
          <CardTitle>Your impact</CardTitle>
          <CardDescription>Questions you have helped with</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold">{answerCount}</p>
          <p className="text-sm text-muted-foreground">answers posted</p>
        </CardContent>
      </Card>
      {profile && profile.tags.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Your tags</CardTitle>
          </CardHeader>
          <CardContent>
            <MOTIONDIV className="flex flex-wrap gap-2">
              {profile.tags.map((tag) => (
                <Badge key={tag.id} variant="secondary">
                  {tag.name}
                </Badge>
              ))}
            </MOTIONDIVEND>
          </CardContent>
        </Card>
      )}
    </MOTIONDIVEND>
  );
}
''',
    "src/app/(alumni)/(app)/questions/page.tsx": '''import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { QuestionCard, AnswerForm } from "@/features/questions";

export default async function AlumniQuestionsPage() {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const questions = await caller.questions.getApprovedQuestions();

  return (
    <MOTIONDIV className="space-y-6 max-w-3xl">
      <MOTIONDIV>
        <h1 className="text-2xl font-bold">Questions board</h1>
        <p className="text-muted-foreground">
          Approved questions from students. Share your experience.
        </p>
      </MOTIONDIVEND>
      {questions.length === 0 ? (
        <p className="text-muted-foreground">No approved questions yet.</p>
      ) : (
        <MOTIONDIV className="space-y-4">
          {questions.map((q) => (
            <MOTIONDIV key={q.id}>
              <QuestionCard question={q} />
              <AnswerForm questionId={q.id} />
            </MOTIONDIVEND>
          ))}
        </MOTIONDIVEND>
      )}
    </MOTIONDIVEND>
  );
}
''',
    "src/app/(moderator)/queue/page.tsx": '''import { ModerationQueue } from "@/features/moderation";

export default function ModeratorQueuePage() {
  return (
    <MOTIONDIV className="space-y-4 max-w-3xl">
      <h1 className="text-2xl font-bold">Moderation queue</h1>
      <p className="text-muted-foreground">
        Review pending questions before they appear on the public board.
      </p>
      <ModerationQueue />
    </MOTIONDIVEND>
  );
}
''',
    "src/app/page.tsx": '''import Link from "next/link";
import { createCaller } from "@/server/api/caller";
import { createTRPCContext } from "@/server/api/trpc";
import { QuestionCard } from "@/features/questions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default async function HomePage({
  searchParams,
}: {
  searchParams: { q?: string };
}) {
  const ctx = await createTRPCContext();
  const caller = createCaller(ctx);
  const questions = await caller.questions.getApprovedQuestions();
  const query = (searchParams.q ?? "").trim().toLowerCase();
  const filtered = query
    ? questions.filter(
        (q) =>
          q.content.toLowerCase().includes(query) ||
          q.student.anonymousName.toLowerCase().includes(query) ||
          q.answers.some(
            (a) =>
              a.content.toLowerCase().includes(query) ||
              a.alumni.displayName.toLowerCase().includes(query),
          ),
      )
    : questions;

  return (
    <MOTIONDIV className="min-h-screen">
      <header className="border-b bg-card">
        <MOTIONDIV className="mx-auto max-w-4xl px-4 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <MOTIONDIV>
            <h1 className="text-2xl font-bold text-primary">VIT.alumni</h1>
            <p className="text-sm text-muted-foreground">
              Anonymous student questions, answered by alumni
            </p>
          </MOTIONDIVEND>
          <Button asChild>
            <Link href="/login">Sign in</Link>
          </Button>
        </MOTIONDIVEND>
      </header>
      <main className="mx-auto max-w-4xl px-4 py-8 space-y-6">
        <form method="get" className="flex gap-2">
          <Input
            name="q"
            placeholder="Search questions, names, or answers…"
            defaultValue={searchParams.q ?? ""}
            className="max-w-md"
          />
          <Button type="submit" variant="secondary">
            Search
          </Button>
        </form>
        {filtered.length === 0 ? (
          <p className="text-muted-foreground">
            {query ? "No matching questions." : "No questions on the board yet."}
          </p>
        ) : (
          <MOTIONDIV className="space-y-4">
            {filtered.map((q) => (
              <QuestionCard key={q.id} question={q} />
            ))}
          </MOTIONDIVEND>
        )}
      </main>
    </MOTIONDIVEND>
  );
}
''',
}


def normalize_motion_placeholders(content: str) -> str:
    content = content.replace("<MOTIONDIV", "<motionDiv")
    content = content.replace("</MOTIONDIVEND>", "</motionDiv>")
    content = content.replace("motionDiv", "div")
    return content


def write_files() -> list[str]:
    written: list[str] = []
    for rel_path, raw in FILES.items():
        path = ROOT / rel_path
        path.parent.mkdir(parents=True, exist_ok=True)
        content = normalize_motion_placeholders(raw)
        path.write_text(content, encoding="utf-8")
        written.append(rel_path)
    return written


def fix_motion_div_projectwide() -> list[str]:
    """Replace any remaining motionDiv with div across source files."""
    fixed: list[str] = []
    for path in ROOT.rglob("*"):
        if path.suffix not in {".tsx", ".ts", ".jsx", ".js"}:
            continue
        if "node_modules" in path.parts or ".next" in path.parts:
            continue
        text = path.read_text(encoding="utf-8")
        if "motionDiv" not in text:
            continue
        path.write_text(text.replace("motionDiv", "div"), encoding="utf-8")
        fixed.append(str(path.relative_to(ROOT)))
    return fixed


if __name__ == "__main__":
    paths = write_files()
    print("Wrote", len(paths), "files:")
    for p in paths:
        print(" ", p)
    motion_fixed = fix_motion_div_projectwide()
    if motion_fixed:
        print("Replaced motionDiv in", len(motion_fixed), "files:")
        for p in motion_fixed:
            print(" ", p)
    else:
        print("No motionDiv remaining in project.")
