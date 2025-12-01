import { z } from "zod";

export const questionSchema = z.object({
  number: z.string(),
  type: z.string(),
  text: z.string(),
  math: z.array(z.string()).default([]),
  table: z.string().nullable(),
  images: z.array(z.string()).default([]),
  options: z.array(z.string()).default([]),
  answer: z.string(),
});

export type Question = z.infer<typeof questionSchema>;

export const questionResponseSchema = z.object({
  questions: z.array(questionSchema),
});

export type QuestionResponse = z.infer<typeof questionResponseSchema>;

export interface QuizState {
  currentQuestionIndex: number;
  answers: Record<number, string>;
  eliminatedOptions: Record<number, string[]>;
  checkedQuestions: Record<number, boolean>;
  completedQuestions: Set<number>;
  startTime: number | null;
  elapsedTime: number;
}

export interface AnswerResult {
  isCorrect: boolean;
  userAnswer: string;
  correctAnswer: string;
}
