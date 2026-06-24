import { z } from "zod";

export const submitQuestionSchema = z.object({
  content: z.string().min(20).max(1000),
});

export const postAnswerSchema = z.object({
  questionId: z.string().min(1),
  content: z.string().min(10).max(2000),
});

export type SubmitQuestionInput = z.infer<typeof submitQuestionSchema>;
export type PostAnswerInput = z.infer<typeof postAnswerSchema>;
