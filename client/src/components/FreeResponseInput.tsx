import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { CheckCircle2, XCircle } from "lucide-react";

interface FreeResponseInputProps {
  value: string;
  onChange: (value: string) => void;
  isChecked: boolean;
  showResult: boolean;
  isCorrect?: boolean;
  correctAnswer?: string;
}

export function FreeResponseInput({
  value,
  onChange,
  isChecked,
  showResult,
  isCorrect,
  correctAnswer,
}: FreeResponseInputProps) {
  const getBorderColor = () => {
    if (showResult) {
      if (isCorrect) return "border-green-500 bg-green-50 dark:bg-green-500/10";
      return "border-red-500 bg-red-50 dark:bg-red-500/10";
    }
    return "";
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-4"
    >
      <div className="flex flex-col gap-2">
        <label className="text-sm font-medium text-muted-foreground">
          Enter your answer:
        </label>
        <div className="relative">
          <Input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Type your answer here..."
            disabled={isChecked}
            className={`
              text-lg py-6 px-4 bg-muted/50
              ${getBorderColor()}
              ${isChecked ? "cursor-not-allowed" : ""}
            `}
            data-testid="input-free-response"
          />
          {showResult && (
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              {isCorrect ? (
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              ) : (
                <XCircle className="w-6 h-6 text-red-500" />
              )}
            </div>
          )}
        </div>
      </div>

      {showResult && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className={`
            p-4 rounded-lg flex items-center gap-3
            ${isCorrect ? "bg-green-50 dark:bg-green-500/10 text-green-700 dark:text-green-400" : "bg-red-50 dark:bg-red-500/10 text-red-700 dark:text-red-400"}
          `}
          data-testid="text-result-message"
        >
          {isCorrect ? (
            <>
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span className="font-medium">Correct! Well done.</span>
            </>
          ) : (
            <>
              <XCircle className="w-5 h-5 shrink-0" />
              <div>
                <span className="font-medium">Incorrect.</span>
                <span className="ml-2">
                  The correct answer is: <strong>{correctAnswer}</strong>
                </span>
              </div>
            </>
          )}
        </motion.div>
      )}

      <p className="text-sm text-muted-foreground">
        Note: For fractions, enter as "a/b" (e.g., "3/4"). For decimals, round to reasonable precision.
      </p>
    </motion.div>
  );
}
