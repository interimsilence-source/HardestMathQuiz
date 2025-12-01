import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Check, BookmarkIcon } from "lucide-react";
import { QuizNavBar } from "@/components/QuizNavBar";
import { MCQOption } from "@/components/MCQOption";
import { FreeResponseInput } from "@/components/FreeResponseInput";
import { MathRenderer, TableRenderer } from "@/components/MathRenderer";
import { questions, TOTAL_QUESTIONS } from "@/data/questions";
import { loadQuizState, saveQuizState, defaultQuizState } from "@/lib/quizStorage";
import type { QuizState } from "@shared/schema";

function normalizeAnswer(answer: string): string {
  return answer
    .toLowerCase()
    .replace(/,/g, "")
    .replace(/\s+/g, "")
    .replace(/\\pi/g, "pi")
    .replace(/π/g, "pi")
    .trim();
}

function checkAnswer(userAnswer: string, correctAnswer: string): boolean {
  const normalizedUser = normalizeAnswer(userAnswer);
  const normalizedCorrect = normalizeAnswer(correctAnswer);

  if (normalizedUser === normalizedCorrect) return true;

  const possibleAnswers = correctAnswer.split(" or ").map(normalizeAnswer);
  if (possibleAnswers.includes(normalizedUser)) return true;

  if (correctAnswer.match(/^[A-D]$/i)) {
    return normalizedUser === correctAnswer.toLowerCase();
  }

  const userNum = parseFloat(normalizedUser);
  const correctNum = parseFloat(normalizedCorrect);
  if (!isNaN(userNum) && !isNaN(correctNum)) {
    if (Math.abs(userNum - correctNum) < 0.01) return true;
  }

  if (normalizedUser.includes("/") || normalizedCorrect.includes("/")) {
    const evalFraction = (frac: string) => {
      const parts = frac.split("/");
      if (parts.length === 2) {
        return parseFloat(parts[0]) / parseFloat(parts[1]);
      }
      return parseFloat(frac);
    };
    const userVal = evalFraction(normalizedUser);
    const correctVal = evalFraction(normalizedCorrect);
    if (!isNaN(userVal) && !isNaN(correctVal)) {
      if (Math.abs(userVal - correctVal) < 0.01) return true;
    }
  }

  return false;
}

export default function Quiz() {
  const [quizState, setQuizState] = useState<QuizState>(() => loadQuizState());
  const [showResult, setShowResult] = useState(false);

  const currentQuestion = questions[quizState.currentQuestionIndex];
  const isMCQ = currentQuestion.options.length > 0;
  const userAnswer = quizState.answers[quizState.currentQuestionIndex] || "";
  const isChecked = quizState.checkedQuestions[quizState.currentQuestionIndex] || false;

  useEffect(() => {
    saveQuizState(quizState);
  }, [quizState]);

  useEffect(() => {
    setShowResult(isChecked);
  }, [isChecked, quizState.currentQuestionIndex]);

  const updateAnswer = useCallback((answer: string) => {
    setQuizState((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [prev.currentQuestionIndex]: answer,
      },
    }));
  }, []);

  const toggleEliminate = useCallback((optionLetter: string) => {
    setQuizState((prev) => {
      const currentEliminated = prev.eliminatedOptions[prev.currentQuestionIndex] || [];
      const isEliminated = currentEliminated.includes(optionLetter);
      return {
        ...prev,
        eliminatedOptions: {
          ...prev.eliminatedOptions,
          [prev.currentQuestionIndex]: isEliminated
            ? currentEliminated.filter((o) => o !== optionLetter)
            : [...currentEliminated, optionLetter],
        },
      };
    });
  }, []);

  const checkCurrentAnswer = useCallback(() => {
    if (!userAnswer) return;

    const isCorrect = checkAnswer(userAnswer, currentQuestion.answer);

    setQuizState((prev) => {
      const newCompletedQuestions = new Set(prev.completedQuestions);
      newCompletedQuestions.add(prev.currentQuestionIndex);

      return {
        ...prev,
        checkedQuestions: {
          ...prev.checkedQuestions,
          [prev.currentQuestionIndex]: true,
        },
        completedQuestions: newCompletedQuestions,
      };
    });

    setShowResult(true);
  }, [userAnswer, currentQuestion.answer]);

  const navigateQuestion = useCallback((direction: "prev" | "next") => {
    setQuizState((prev) => {
      const newIndex =
        direction === "next"
          ? Math.min(prev.currentQuestionIndex + 1, TOTAL_QUESTIONS - 1)
          : Math.max(prev.currentQuestionIndex - 1, 0);
      return {
        ...prev,
        currentQuestionIndex: newIndex,
      };
    });
    setShowResult(false);
  }, []);

  const jumpToQuestion = useCallback((index: number) => {
    setQuizState((prev) => ({
      ...prev,
      currentQuestionIndex: index,
    }));
    setShowResult(quizState.checkedQuestions[index] || false);
  }, [quizState.checkedQuestions]);

  const getOptionLetter = (option: string): string => {
    const match = option.match(/^([A-D])\)/);
    return match ? match[1] : "";
  };

  const eliminatedOptions = quizState.eliminatedOptions[quizState.currentQuestionIndex] || [];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <QuizNavBar
        currentQuestion={quizState.currentQuestionIndex}
        totalQuestions={TOTAL_QUESTIONS}
        onQuestionSelect={jumpToQuestion}
        completedQuestions={quizState.completedQuestions}
        answeredQuestions={quizState.answers}
      />

      <main className="flex-1 container max-w-4xl mx-auto px-4 py-6 md:py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={quizState.currentQuestionIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            <Card className="mb-6">
              <CardContent className="p-6">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3">
                    <span 
                      className="text-2xl font-bold text-primary"
                      data-testid="text-question-number"
                    >
                      {currentQuestion.number}
                    </span>
                    <Badge variant="secondary" data-testid="badge-question-type">
                      {currentQuestion.type}
                    </Badge>
                  </div>
                  {isChecked && (
                    <Badge 
                      variant={checkAnswer(userAnswer, currentQuestion.answer) ? "default" : "destructive"}
                      className={checkAnswer(userAnswer, currentQuestion.answer) ? "bg-green-500" : ""}
                      data-testid="badge-result"
                    >
                      {checkAnswer(userAnswer, currentQuestion.answer) ? "Correct" : "Incorrect"}
                    </Badge>
                  )}
                </div>

                <div 
                  className="text-lg leading-relaxed mb-6"
                  data-testid="text-question"
                >
                  <MathRenderer text={currentQuestion.text} />
                </div>

                {currentQuestion.math && currentQuestion.math.length > 0 && (
                  <div className="space-y-2 mb-6">
                    {currentQuestion.math.map((mathExpr, idx) => (
                      <div key={idx} className="text-lg">
                        <MathRenderer text={mathExpr} />
                      </div>
                    ))}
                  </div>
                )}

                {currentQuestion.table && (
                  <TableRenderer html={currentQuestion.table} className="mb-6" />
                )}

                {currentQuestion.images && currentQuestion.images.length > 0 && (
                  <div className="bg-muted/50 rounded-lg p-4 mb-6 text-center">
                    <p className="text-sm text-muted-foreground">
                      [Diagram: {currentQuestion.images.join(", ")}]
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      Refer to the original question for the diagram.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="mb-6">
              <CardContent className="p-6">
                {isMCQ ? (
                  <div className="space-y-3">
                    {currentQuestion.options.map((option) => {
                      const letter = getOptionLetter(option);
                      return (
                        <MCQOption
                          key={letter}
                          label={letter}
                          text={option}
                          isSelected={userAnswer === letter}
                          isEliminated={eliminatedOptions.includes(letter)}
                          isChecked={isChecked}
                          showResult={showResult}
                          correctAnswer={currentQuestion.answer}
                          onSelect={() => updateAnswer(letter)}
                          onEliminate={() => toggleEliminate(letter)}
                        />
                      );
                    })}
                  </div>
                ) : (
                  <FreeResponseInput
                    value={userAnswer}
                    onChange={updateAnswer}
                    isChecked={isChecked}
                    showResult={showResult}
                    isCorrect={checkAnswer(userAnswer, currentQuestion.answer)}
                    correctAnswer={currentQuestion.answer}
                  />
                )}
              </CardContent>
            </Card>

            <div className="flex items-center justify-between gap-4">
              <Button
                variant="outline"
                onClick={() => navigateQuestion("prev")}
                disabled={quizState.currentQuestionIndex === 0}
                className="gap-2"
                data-testid="button-prev"
              >
                <ChevronLeft className="w-4 h-4" />
                <span className="hidden sm:inline">Previous</span>
              </Button>

              <Button
                onClick={checkCurrentAnswer}
                disabled={!userAnswer || isChecked}
                className="gap-2 min-w-[120px]"
                data-testid="button-check"
              >
                <Check className="w-4 h-4" />
                Check
              </Button>

              <Button
                variant="outline"
                onClick={() => navigateQuestion("next")}
                disabled={quizState.currentQuestionIndex === TOTAL_QUESTIONS - 1}
                className="gap-2"
                data-testid="button-next"
              >
                <span className="hidden sm:inline">Next</span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
