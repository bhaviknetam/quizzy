import React from "react";
import { motion } from "framer-motion";

interface QuizQuestionProps {
  question: {
    question: string;
    options: {
      a: string;
      b: string;
      c: string;
      d: string;
    };
    answer: string;
  };
  options: {
    a: string;
    b: string;
    c: string;
    d: string;
  };
  onAnswer: (isCorrect: boolean) => void;
  currentQuestion: number;
  totalQuestions: number;
  timer: number;
}

const QuizQuestion: React.FC<QuizQuestionProps> = ({
  question,
  options,
  onAnswer,
  currentQuestion,
  totalQuestions,
}) => {
  const handleOptionClick = (key: "a" | "b" | "c" | "d") => {
    const correctKey = (question.answer || "").toLowerCase().trim() as
      | "a"
      | "b"
      | "c"
      | "d";
    const isCorrect = key === correctKey;
    onAnswer(isCorrect);
  };

  const optionKeys: Array<"a" | "b" | "c" | "d"> = ["a", "b", "c", "d"];

  return (
    <motion.div
      key={currentQuestion}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25 }}
      className="rounded-2xl border border-slate-800 bg-slate-950/80 p-5 shadow-md shadow-cyan-500/10"
    >
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex-1">
          <p className="text-[11px] uppercase tracking-[0.2em] text-slate-500">
            Question {currentQuestion} / {totalQuestions}
          </p>
          <h3 className="mt-2 text-sm font-medium leading-relaxed text-slate-50 sm:text-base">
            {question.question}
          </h3>
        </div>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {optionKeys.map((key) => (
          <button
            key={key}
            onClick={() => handleOptionClick(key)}
            className="group flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-3 text-left text-xs text-slate-200 hover:border-cyan-400/70 hover:bg-slate-900 hover:shadow-[0_0_18px_rgba(34,211,238,0.4)] transition-all"
          >
            <span className="mt-0.5 flex h-6 w-6 items-center justify-center rounded-full border border-cyan-500/60 bg-slate-950/80 text-[11px] font-semibold text-cyan-300">
              {key.toUpperCase()}
            </span>
            <span className="text-[13px] leading-relaxed text-slate-100">
              {options[key]}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
};

export default QuizQuestion;
