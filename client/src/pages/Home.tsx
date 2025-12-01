import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent } from "@/components/ui/card";
import { Calculator, BookOpen, Target, Trophy, ArrowRight, RotateCcw } from "lucide-react";
import { getProgress, clearQuizState } from "@/lib/quizStorage";
import { ThemeToggle } from "@/components/ThemeToggle";

export default function Home() {
  const [, setLocation] = useLocation();
  const progress = getProgress();

  const handleStartQuiz = () => {
    setLocation("/quiz");
  };

  const handleContinueQuiz = () => {
    setLocation("/quiz");
  };

  const handleResetProgress = () => {
    clearQuizState();
    window.location.reload();
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="fixed top-0 right-0 p-4 z-50">
        <ThemeToggle />
      </header>
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full text-primary text-sm font-medium mb-6">
            <Target className="w-4 h-4" />
            Digital SAT Math Practice
          </div>
          
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 tracking-tight"
            data-testid="text-title"
          >
            Hardest 150 Math
            <br />
            <span className="text-primary">for DSAT</span>
          </h1>
          
          <p 
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8"
            data-testid="text-subtitle"
          >
            Master the most challenging Digital SAT math questions with instant feedback and detailed progress tracking.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            {progress.completed > 0 ? (
              <>
                <Button 
                  size="lg" 
                  onClick={handleContinueQuiz}
                  className="gap-2 min-w-[200px]"
                  data-testid="button-continue-quiz"
                >
                  Continue Practice
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline"
                  onClick={handleResetProgress}
                  className="gap-2"
                  data-testid="button-reset-progress"
                >
                  <RotateCcw className="w-4 h-4" />
                  Start Over
                </Button>
              </>
            ) : (
              <Button 
                size="lg" 
                onClick={handleStartQuiz}
                className="gap-2 min-w-[200px]"
                data-testid="button-start-quiz"
              >
                Start Practice
                <ArrowRight className="w-4 h-4" />
              </Button>
            )}
          </div>
        </motion.div>

        {progress.completed > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mb-12"
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Trophy className="w-5 h-5 text-primary" />
                    <span className="font-medium text-foreground">Your Progress</span>
                  </div>
                  <span className="text-sm text-muted-foreground" data-testid="text-progress">
                    {progress.completed} of {progress.total} completed
                  </span>
                </div>
                <Progress value={progress.percentage} className="h-3" data-testid="progress-bar" />
                <p className="text-sm text-muted-foreground mt-2 text-center">
                  {progress.percentage}% complete
                </p>
              </CardContent>
            </Card>
          </motion.div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Calculator className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Bluebook Style</h3>
              <p className="text-sm text-muted-foreground">
                Practice with the exact interface used in the real Digital SAT
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Instant Feedback</h3>
              <p className="text-sm text-muted-foreground">
                Check your answers immediately and learn from mistakes
              </p>
            </CardContent>
          </Card>

          <Card className="hover-elevate">
            <CardContent className="p-6 text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">150 Hard Questions</h3>
              <p className="text-sm text-muted-foreground">
                Curated collection of the most challenging DSAT problems
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-sm text-muted-foreground"
        >
          <p>
            Practice includes MCQ and Free Response questions covering Algebra, Geometry, Trigonometry, and more.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
