import { motion } from "framer-motion";
import { X } from "lucide-react";
import { MathRenderer } from "./MathRenderer";

interface MCQOptionProps {
  label: string;
  text: string;
  isSelected: boolean;
  isEliminated: boolean;
  isCorrect?: boolean;
  isChecked: boolean;
  showResult: boolean;
  correctAnswer?: string;
  onSelect: () => void;
  onEliminate: () => void;
}

export function MCQOption({
  label,
  text,
  isSelected,
  isEliminated,
  isChecked,
  showResult,
  correctAnswer,
  onSelect,
  onEliminate,
}: MCQOptionProps) {
  const isCorrectAnswer = showResult && correctAnswer === label;
  const isWrongSelection = showResult && isSelected && correctAnswer !== label;

  const getBorderColor = () => {
    if (showResult) {
      if (isCorrectAnswer) return "border-green-500 bg-green-50 dark:bg-green-500/10";
      if (isWrongSelection) return "border-red-500 bg-red-50 dark:bg-red-500/10";
    }
    if (isSelected) return "border-primary bg-primary/5";
    return "border-border hover:border-primary/50";
  };

  const displayText = text.replace(/^[A-D]\)\s*/, "");

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.2 }}
      className={`
        relative flex items-center gap-4 p-4 rounded-lg border-2 transition-all cursor-pointer
        ${getBorderColor()}
        ${isEliminated ? "opacity-40" : ""}
        ${isChecked ? "pointer-events-none" : ""}
      `}
      onClick={!isEliminated && !isChecked ? onSelect : undefined}
      data-testid={`option-${label.toLowerCase()}`}
    >
      <div
        className={`
          w-10 h-10 rounded-full border-2 flex items-center justify-center font-semibold text-lg shrink-0
          ${isSelected ? "bg-primary text-primary-foreground border-primary" : "border-muted-foreground/30"}
          ${isCorrectAnswer ? "bg-green-500 text-white border-green-500" : ""}
          ${isWrongSelection ? "bg-red-500 text-white border-red-500" : ""}
        `}
      >
        {label}
      </div>

      <div className={`flex-1 text-lg ${isEliminated ? "line-through" : ""}`}>
        <MathRenderer text={displayText} />
      </div>

      {!isChecked && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEliminate();
          }}
          className={`
            p-2 rounded-md transition-colors shrink-0
            ${isEliminated ? "bg-muted text-muted-foreground" : "hover:bg-muted text-muted-foreground hover:text-foreground"}
          `}
          aria-label={isEliminated ? "Restore option" : "Eliminate option"}
          data-testid={`button-eliminate-${label.toLowerCase()}`}
        >
          <X className="w-4 h-4" />
        </button>
      )}

      {showResult && isCorrectAnswer && (
        <span className="text-green-600 font-medium text-sm shrink-0">Correct</span>
      )}
      {showResult && isWrongSelection && (
        <span className="text-red-600 font-medium text-sm shrink-0">Incorrect</span>
      )}
    </motion.div>
  );
}
