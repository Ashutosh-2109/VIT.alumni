"use client";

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
        <div className="flex flex-wrap items-center justify-between gap-2">
          <CardTitle className="text-base font-medium">
            {question.student.anonymousName}
          </CardTitle>
          <div className="flex items-center gap-2">
            <CardDescription>{formatDate(question.createdAt)}</CardDescription>
            {showStatus && question.status && (
              <Badge variant={statusVariant(question.status)}>
                {question.status.toLowerCase()}
              </Badge>
            )}
          </div>
        </div>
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
          <div className="space-y-3 border-t pt-4">
            {question.answers.map((answer) => (
              <div key={answer.id} className="rounded-lg bg-muted/50 p-3">
                <p className="text-sm font-medium">{answer.alumni.displayName}</p>
                <div className="flex flex-wrap gap-1 my-1">
                  {answer.alumni.tags.map((tag) => (
                    <Badge key={tag.id} variant="outline">
                      {tag.name}
                    </Badge>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground mb-1">
                  {formatDate(answer.createdAt)}
                </p>
                <p className="text-sm whitespace-pre-wrap">{answer.content}</p>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
