import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Timer, ArrowLeft, ArrowRight } from "lucide-react";
import QuizQuestion from "./QuizQuestion";

interface QuizProps {
  questions: any[];
  onComplete: (answers: boolean[]) => void;
}

/**
 * Manages quiz flow, question navigation, and per-question timer.
 */
const Quiz: React.FC<QuizProps> = ({ questions, onComplete }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [timer, setTimer] = useState(30);
  const [showControls, setShowControls] = useState(false);

  const currentQuestion = questions[currentQuestionIndex];

  useEffect(() => {
    setTimer(30);
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          handleAnswer(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestionIndex]);

  const handleAnswer = (isCorrect: boolean) => {
    const newAnswers = [...answers, isCorrect];
    setAnswers(newAnswers);

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const navigateQuestion = (direction: "prev" | "next") => {
    if (direction === "prev" && currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
    } else if (
      direction === "next" &&
      currentQuestionIndex < questions.length - 1 &&
      answers.length > currentQuestionIndex
    ) {
      setCurrentQuestionIndex((prev) => prev + 1);
    }
  };

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <motion.div
      className="w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setShowControls(true)}
      onMouseLeave={() => setShowControls(false)}
    >
      {/* Top bar: timer + overall progress */}
      <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-slate-900/80 px-3 py-1 text-xs text-cyan-100">
          <Timer className="h-4 w-4 text-cyan-300" />
          <span>{timer}s remaining</span>
          <div className="relative ml-2 h-1.5 w-20 overflow-hidden rounded-full bg-slate-800">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all"
              style={{ width: `${(timer / 30) * 100}%` }}
            />
          </div>
        </div>

        <div className="flex flex-1 items-center gap-3 md:justify-end">
          <span className="text-[11px] text-slate-400">
            Question {currentQuestionIndex + 1} of {questions.length}
          </span>
          <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-slate-800">
            <div
              className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="mb-5">
        <AnimatePresence mode="wait">
          <QuizQuestion
            key={currentQuestionIndex}
            question={currentQuestion}
            options={currentQuestion.options}
            onAnswer={handleAnswer}
            currentQuestion={currentQuestionIndex + 1}
            totalQuestions={questions.length}
            timer={timer}
          />
        </AnimatePresence>
      </div>

      {/* Navigation controls */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            className="mt-4 flex items-center justify-between text-xs text-slate-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              onClick={() => navigateQuestion("prev")}
              disabled={currentQuestionIndex === 0}
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 transition-all ${currentQuestionIndex === 0
                  ? "border-slate-800 text-slate-600 cursor-not-allowed"
                  : "border-slate-700 bg-slate-900 hover:border-cyan-400 hover:text-cyan-200"
                }`}
            >
              <ArrowLeft size={14} />
              Prev
            </button>

            <div className="flex space-x-1">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={`h-1.5 w-4 rounded-full transition-all ${index === currentQuestionIndex
                      ? "bg-cyan-400"
                      : index < answers.length
                        ? "bg-cyan-500/40"
                        : "bg-slate-700"
                    }`}
                />
              ))}
            </div>

            <button
              onClick={() => navigateQuestion("next")}
              disabled={
                currentQuestionIndex === questions.length - 1 ||
                answers.length <= currentQuestionIndex
              }
              className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 transition-all ${currentQuestionIndex === questions.length - 1 ||
                  answers.length <= currentQuestionIndex
                  ? "border-slate-800 text-slate-600 cursor-not-allowed"
                  : "border-slate-700 bg-slate-900 hover:border-cyan-400 hover:text-cyan-200"
                }`}
            >
              Next
              <ArrowRight size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default Quiz;
