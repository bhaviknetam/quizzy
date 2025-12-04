import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Award, RefreshCw, Share2, Loader2 } from "lucide-react";
import { generateFeedback } from "../services/quizService";

interface ResultsProps {
  answers: boolean[];
  totalQuestions: number;
  topic: string;
  difficulty?: string;
  onRestart: () => void;
}

/**
 * Displays final score, percentage and AI-generated feedback.
 */
const Results: React.FC<ResultsProps> = ({
  answers,
  totalQuestions,
  topic,
  difficulty,
  onRestart,
}) => {
  const [score, setScore] = useState(0);
  const [percentage, setPercentage] = useState(0);
  const [message, setMessage] = useState("");
  const [isGeneratingFeedback, setIsGeneratingFeedback] = useState(true);

  useEffect(() => {
    const correctAnswers = answers.filter((a) => a).length;
    const calculatedScore = correctAnswers;
    const calculatedPercentage = Math.round(
      (correctAnswers / totalQuestions) * 100
    );

    let currentScore = 0;
    const scoreInterval = setInterval(() => {
      if (currentScore >= calculatedScore) {
        clearInterval(scoreInterval);
      } else {
        currentScore += 1;
        setScore(currentScore);
      }
    }, 50);

    let currentPercentage = 0;
    const percentageInterval = setInterval(() => {
      if (currentPercentage >= calculatedPercentage) {
        clearInterval(percentageInterval);
      } else {
        currentPercentage += 1;
        setPercentage(currentPercentage);
      }
    }, 20);

    const fetchFeedback = async () => {
      setIsGeneratingFeedback(true);
      try {
        const feedback = await generateFeedback(
          topic,
          calculatedScore,
          totalQuestions
        );
        setMessage(feedback);
      } catch (error) {
        console.error("Error generating feedback:", error);
        if (calculatedPercentage >= 90) {
          setMessage("Outstanding! You're an expert on this topic!");
        } else if (calculatedPercentage >= 70) {
          setMessage("Great job! You have strong knowledge in this area.");
        } else if (calculatedPercentage >= 50) {
          setMessage("Good effort! You know the basics, but could improve.");
        } else {
          setMessage("Keep learning! This topic needs more of your attention.");
        }
      } finally {
        setIsGeneratingFeedback(false);
      }
    };

    fetchFeedback();

    return () => {
      clearInterval(scoreInterval);
      clearInterval(percentageInterval);
    };
  }, [answers, totalQuestions, topic]);

  const getScoreColor = () => {
    if (percentage >= 80) return "text-emerald-400";
    if (percentage >= 60) return "text-amber-300";
    return "text-rose-300";
  };

  const ringColor = () => {
    if (percentage >= 80) return "text-emerald-400";
    if (percentage >= 60) return "text-amber-300";
    return "text-rose-400";
  };

  return (
    <motion.div
      className="w-full max-w-lg mx-auto"
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
    >
      <div className="relative overflow-hidden rounded-3xl border border-cyan-500/25 bg-slate-950/90 p-6 shadow-2xl backdrop-blur">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.15),_transparent_60%)]" />

        <div className="relative text-center mb-6">
          <motion.div
            className="inline-flex p-4 rounded-full border border-cyan-500/40 bg-slate-900/90 mb-4"
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{
              type: "spring",
              stiffness: 260,
              damping: 20,
              delay: 0.3,
            }}
          >
            <Award size={32} className="text-cyan-300" />
          </motion.div>
          <h2 className="text-xl font-semibold text-slate-50">
            Session Complete.
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            You&apos;ve just finished a quiz on{" "}
            <span className="text-cyan-300 font-medium">{topic}</span>{" "}
            {difficulty && (
              <>
                at{" "}
                <span className="text-slate-200">
                  {difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                </span>{" "}
                difficulty.
              </>
            )}
          </p>
        </div>

        {/* Score ring */}
        <div className="relative mx-auto mb-6 flex items-center justify-center">
          <div className="relative">
            <svg className="w-32 h-32">
              <circle
                className="text-slate-800"
                strokeWidth="7"
                stroke="currentColor"
                fill="transparent"
                r="58"
                cx="64"
                cy="64"
              />
              <motion.circle
                className={ringColor()}
                strokeWidth="7"
                stroke="currentColor"
                strokeLinecap="round"
                fill="transparent"
                r="58"
                cx="64"
                cy="64"
                initial={{
                  strokeDasharray: "364 364",
                  strokeDashoffset: 364,
                }}
                animate={{
                  strokeDashoffset: 364 - (364 * percentage) / 100,
                }}
                transition={{ duration: 1, delay: 0.4 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className={`text-3xl font-bold ${getScoreColor()} drop-shadow`}
              >
                {percentage}%
              </span>
              <span className="mt-1 text-[11px] uppercase tracking-[0.17em] text-slate-500">
                Accuracy
              </span>
            </div>
          </div>
        </div>

        {/* Text summary */}
        <div className="relative mb-5 text-center">
          <p className="text-sm font-medium text-slate-100">
            Score:{" "}
            <span className={getScoreColor()}>
              {score}/{totalQuestions}
            </span>
          </p>
          {isGeneratingFeedback ? (
            <div className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-400">
              <Loader2 className="h-4 w-4 animate-spin text-cyan-300" />
              <span>Analyzing your performance and composing feedback…</span>
            </div>
          ) : (
            <p className="mt-3 text-xs text-slate-300">{message}</p>
          )}
        </div>

        {/* Breakdown */}
        <div className="relative mb-6 rounded-2xl border border-slate-800 bg-slate-950/80 px-4 py-3 text-xs text-slate-300">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-emerald-300">
                Correct
              </div>
              <div className="mt-1 text-lg font-semibold text-emerald-300">
                {answers.filter((a) => a).length}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-rose-300">
                Wrong
              </div>
              <div className="mt-1 text-lg font-semibold text-rose-300">
                {answers.filter((a) => !a).length}
              </div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-400">
                Total
              </div>
              <div className="mt-1 text-lg font-semibold text-slate-100">
                {totalQuestions}
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="relative flex flex-col gap-3 sm:flex-row">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={onRestart}
            className="flex-1 inline-flex items-center justify-center rounded-full bg-cyan-500/90 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors"
          >
            <RefreshCw size={16} className="mr-2" />
            Run Another Quiz
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            onClick={() =>
              alert("Share functionality would be implemented here.")
            }
            className="flex-1 inline-flex items-center justify-center rounded-full border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-cyan-400 hover:text-cyan-200 transition-all"
          >
            <Share2 size={16} className="mr-2" />
            Share Session
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default Results;
