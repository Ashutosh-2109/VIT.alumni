import type { PrismaClient } from "@prisma/client";
import { QuestionStatus } from "@prisma/client";

export async function submitQuestion(
  studentId: string,
  content: string,
  prisma: PrismaClient,
) {
  return prisma.question.create({
    data: {
      content,
      studentId,
      status: QuestionStatus.PENDING,
    },
  });
}

export async function getApprovedQuestions(prisma: PrismaClient) {
  return prisma.question.findMany({
    where: { status: QuestionStatus.APPROVED },
    orderBy: { createdAt: "desc" },
    include: {
      student: {
        select: { anonymousName: true },
      },
      answers: {
        orderBy: { createdAt: "asc" },
        include: {
          alumni: {
            include: { tags: true },
          },
        },
      },
    },
  });
}

export async function getAnswersForQuestion(
  questionId: string,
  prisma: PrismaClient,
) {
  return prisma.answer.findMany({
    where: { questionId },
    orderBy: { createdAt: "asc" },
    include: {
      alumni: {
        include: { tags: true },
      },
    },
  });
}

export async function postAnswer(
  alumniId: string,
  questionId: string,
  content: string,
  prisma: PrismaClient,
) {
  return prisma.answer.create({
    data: {
      content,
      questionId,
      alumniId,
    },
    include: {
      alumni: {
        include: { tags: true },
      },
    },
  });
}

export async function getStudentQuestions(
  studentId: string,
  prisma: PrismaClient,
) {
  return prisma.question.findMany({
    where: { studentId },
    orderBy: { createdAt: "desc" },
    include: {
      answers: true,
    },
  });
}
