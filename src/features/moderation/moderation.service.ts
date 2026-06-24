import type { PrismaClient } from "@prisma/client";
import { QuestionStatus } from "@prisma/client";

export async function getPendingQuestions(prisma: PrismaClient) {
  return prisma.question.findMany({
    where: { status: QuestionStatus.PENDING },
    orderBy: { createdAt: "asc" },
    include: {
      student: {
        select: { anonymousName: true },
      },
    },
  });
}

export async function approveQuestion(
  questionId: string,
  moderatorId: string,
  prisma: PrismaClient,
) {
  return prisma.question.update({
    where: { id: questionId },
    data: {
      status: QuestionStatus.APPROVED,
      moderatorId,
      moderatedAt: new Date(),
      rejectionReason: null,
    },
  });
}

export async function rejectQuestion(
  questionId: string,
  moderatorId: string,
  reason: string,
  prisma: PrismaClient,
) {
  return prisma.question.update({
    where: { id: questionId },
    data: {
      status: QuestionStatus.REJECTED,
      moderatorId,
      moderatedAt: new Date(),
      rejectionReason: reason,
    },
  });
}
