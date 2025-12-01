import type { QuizState } from "@shared/schema";

const STORAGE_KEY = "dsat_quiz_state";

export const defaultQuizState: QuizState = {
  currentQuestionIndex: 0,
  answers: {},
  eliminatedOptions: {},
  checkedQuestions: {},
  completedQuestions: new Set(),
  startTime: null,
  elapsedTime: 0,
};

export function saveQuizState(state: QuizState): void {
  try {
    const serializableState = {
      ...state,
      completedQuestions: Array.from(state.completedQuestions),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(serializableState));
  } catch (error) {
    console.error("Failed to save quiz state:", error);
  }
}

export function loadQuizState(): QuizState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...parsed,
        completedQuestions: new Set(parsed.completedQuestions || []),
      };
    }
  } catch (error) {
    console.error("Failed to load quiz state:", error);
  }
  return defaultQuizState;
}

export function clearQuizState(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error("Failed to clear quiz state:", error);
  }
}

export function getProgress(): { completed: number; total: number; percentage: number } {
  const state = loadQuizState();
  const completed = state.completedQuestions.size;
  const total = 150;
  const percentage = Math.round((completed / total) * 100);
  return { completed, total, percentage };
}
