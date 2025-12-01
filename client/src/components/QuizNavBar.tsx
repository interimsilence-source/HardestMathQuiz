import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  BookOpen,
  Clock,
  Calculator,
  FileText,
  Maximize2,
  Minimize2,
  Grid3X3,
  Home,
} from "lucide-react";
import { useLocation } from "wouter";
import { ThemeToggle } from "@/components/ThemeToggle";

interface QuizNavBarProps {
  currentQuestion: number;
  totalQuestions: number;
  onQuestionSelect: (index: number) => void;
  completedQuestions: Set<number>;
  answeredQuestions: Record<number, string>;
}

export function QuizNavBar({
  currentQuestion,
  totalQuestions,
  onQuestionSelect,
  completedQuestions,
  answeredQuestions,
}: QuizNavBarProps) {
  const [, setLocation] = useLocation();
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isJumpPanelOpen, setIsJumpPanelOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedTime((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch (error) {
      console.error("Fullscreen error:", error);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleQuestionJump = (index: number) => {
    onQuestionSelect(index);
    setIsJumpPanelOpen(false);
  };

  const getQuestionStatus = (index: number) => {
    if (index === currentQuestion) return "current";
    if (completedQuestions.has(index)) return "completed";
    if (answeredQuestions[index]) return "answered";
    return "unanswered";
  };

  return (
    <div className="sticky top-0 z-50 bg-background border-b">
      <div className="flex items-center justify-between px-2 md:px-4 py-2 gap-2">
        <div className="flex items-center gap-1 md:gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setLocation("/")}
            className="gap-1 text-xs md:text-sm"
            data-testid="button-home"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">Home</span>
          </Button>

          <Separator orientation="vertical" className="h-6 hidden sm:block" />

          <Dialog>
            <DialogTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-1 text-xs md:text-sm"
                data-testid="button-directions"
              >
                <BookOpen className="w-4 h-4" />
                <span className="hidden sm:inline">Directions</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Directions</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  This quiz contains 150 math questions covering various topics including Algebra, Geometry, Trigonometry, and more.
                </p>
                <p>
                  <strong>Multiple Choice Questions:</strong> Select one answer from the four options provided. You can eliminate options you think are incorrect.
                </p>
                <p>
                  <strong>Free Response Questions:</strong> Enter your numeric answer in the input field. Fractions can be entered as "a/b" format.
                </p>
                <p>
                  Click "Check" to verify your answer. Use the navigation buttons or question grid to move between questions.
                </p>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <div 
            className="flex items-center gap-1 text-sm font-medium bg-muted px-2 py-1 rounded"
            data-testid="text-timer"
          >
            <Clock className="w-4 h-4" />
            <span>{formatTime(elapsedTime)}</span>
          </div>

          <span 
            className="text-sm font-medium text-muted-foreground hidden sm:inline"
            data-testid="text-question-counter"
          >
            {currentQuestion + 1} of {totalQuestions}
          </span>
        </div>

        <div className="flex items-center gap-1 md:gap-2">
          <Dialog>
            <DialogTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-1 text-xs md:text-sm"
                data-testid="button-calculator"
              >
                <Calculator className="w-4 h-4" />
                <span className="hidden sm:inline">Calculator</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Calculator</DialogTitle>
              </DialogHeader>
              <div className="text-center py-8">
                <Calculator className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
                <p className="text-sm text-muted-foreground">
                  Use your device's calculator or the Desmos calculator at{" "}
                  <a 
                    href="https://www.desmos.com/scientific" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-primary underline"
                  >
                    desmos.com/scientific
                  </a>
                </p>
              </div>
            </DialogContent>
          </Dialog>

          <Dialog>
            <DialogTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-1 text-xs md:text-sm"
                data-testid="button-reference"
              >
                <FileText className="w-4 h-4" />
                <span className="hidden sm:inline">Reference</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
              <DialogHeader>
                <DialogTitle>Reference Sheet</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 text-sm">
                <div>
                  <h4 className="font-semibold mb-2">Geometry Formulas</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>Area of a circle: A = πr²</li>
                    <li>Circumference: C = 2πr</li>
                    <li>Area of a rectangle: A = lw</li>
                    <li>Area of a triangle: A = ½bh</li>
                    <li>Pythagorean theorem: a² + b² = c²</li>
                    <li>Volume of a sphere: V = (4/3)πr³</li>
                    <li>Volume of a cylinder: V = πr²h</li>
                    <li>Volume of a cone: V = (1/3)πr²h</li>
                  </ul>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-2">Algebra</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>Quadratic formula: x = (-b ± √(b²-4ac)) / 2a</li>
                    <li>Slope: m = (y₂ - y₁) / (x₂ - x₁)</li>
                    <li>Distance: d = √((x₂-x₁)² + (y₂-y₁)²)</li>
                  </ul>
                </div>
                <Separator />
                <div>
                  <h4 className="font-semibold mb-2">Trigonometry</h4>
                  <ul className="space-y-1 text-muted-foreground">
                    <li>sin²θ + cos²θ = 1</li>
                    <li>For complementary angles: sin A = cos B</li>
                    <li>tan θ = sin θ / cos θ</li>
                  </ul>
                </div>
              </div>
            </DialogContent>
          </Dialog>

          <Sheet open={isJumpPanelOpen} onOpenChange={setIsJumpPanelOpen}>
            <SheetTrigger asChild>
              <Button 
                variant="ghost" 
                size="sm" 
                className="gap-1 text-xs md:text-sm"
                data-testid="button-question-grid"
              >
                <Grid3X3 className="w-4 h-4" />
                <span className="hidden sm:inline">Questions</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Question Navigator</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <div className="flex items-center gap-4 mb-4 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-green-500" />
                    <span className="text-muted-foreground">Completed</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-primary" />
                    <span className="text-muted-foreground">Current</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-sm bg-amber-500" />
                    <span className="text-muted-foreground">Answered</span>
                  </div>
                </div>
                <div className="grid grid-cols-6 gap-2">
                  {Array.from({ length: totalQuestions }, (_, i) => {
                    const status = getQuestionStatus(i);
                    return (
                      <button
                        key={i}
                        onClick={() => handleQuestionJump(i)}
                        className={`
                          w-full aspect-square rounded-md text-sm font-medium transition-colors
                          flex items-center justify-center
                          ${status === "current" ? "bg-primary text-primary-foreground" : ""}
                          ${status === "completed" ? "bg-green-500 text-white" : ""}
                          ${status === "answered" ? "bg-amber-500 text-white" : ""}
                          ${status === "unanswered" ? "bg-muted hover:bg-muted/80 text-foreground" : ""}
                        `}
                        data-testid={`button-question-${i + 1}`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <Separator orientation="vertical" className="h-6 hidden sm:block" />

          <ThemeToggle />

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleFullscreen}
            data-testid="button-fullscreen"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
