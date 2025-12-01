import type { Question } from "@shared/schema";

export interface IStorage {
  getQuestions(): Promise<Question[]>;
  getQuestion(number: string): Promise<Question | undefined>;
  getTotalQuestions(): Promise<number>;
}

const questions: Question[] = [
  { number: "1", type: "Algebra", text: "$(x+7)$ is a factor of the quadratic function $y=f(x)$ and $x=c$ is a positive zero of the function. If the minimum of the function is $(\\frac{63}{8},k)$ what is the value of c?", math: ["\\(x+7\\)", "\\(y=f(x)\\)", "\\(x=c\\)", "\\(\\left(\\frac{63}{8},k\\right)\\)"], table: null, images: [], options: [], answer: "22.75" },
  { number: "2", type: "Trigonometry / Algebra", text: "For two acute angles, $\\angle A$ and $\\angle B$, $\\cos A = \\sin B$. The measures, in degrees, of $\\angle A$ and $\\angle B$ are $13x+10$ and $48+3x$, respectively. What is the value of x?", math: [], table: null, images: [], options: [], answer: "2" },
  { number: "3", type: "Linear Functions", text: "A baseball coach charges each athlete $150 for the first month and $95 for each additional month. Which of the following functions correctly represents the total revenue $R(m)$, in dollars, for m months and n athletes, where m and n are positive integers?", math: [], table: null, images: [], options: ["A) \\(R(m)=95mn+55\\)", "B) \\(R(m)=95mn+150\\)", "C) \\(R(m)=95mn+55n\\)", "D) \\(R(m)=95mn+150n\\)"], answer: "C" },
];

export class MemStorage implements IStorage {
  async getQuestions(): Promise<Question[]> {
    return questions;
  }

  async getQuestion(number: string): Promise<Question | undefined> {
    return questions.find((q) => q.number === number);
  }

  async getTotalQuestions(): Promise<number> {
    return questions.length;
  }
}

export const storage = new MemStorage();
