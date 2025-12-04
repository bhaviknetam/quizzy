import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, XCircle } from "lucide-react";
import Quiz from "./Quiz";
import Results from "./Results";
import generateQuiz from "../services/quizService";

interface QuizData {
  questions: any[];
  topic: string;
  difficulty: string;
}

/**
 * QuizPage orchestrates quiz generation, the quiz itself, and results.
 */
const QuizPage: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [appState, setAppState] = useState<"loading" | "quiz" | "results" | "error">("loading");
  const [quizData, setQuizData] = useState<QuizData>({
    questions: [],
    topic: "",
    difficulty: "",
  });
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [error, setError] = useState<string | null>(null);

  // topic & difficulty passed from Landing or other screens
  const { topic = "", difficulty = "medium" } = (location.state as any) || {};

  useEffect(() => {
    if (!topic) {
      navigate("/");
      return;
    }
    handleStartQuiz(topic, difficulty);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic, difficulty]);

  const handleStartQuiz = async (quizTopic: string, quizDifficulty: string) => {
    setAppState("loading");
    setError(null);

    try {
      const questions = await generateQuiz(quizDifficulty, quizTopic);
      setQuizData({
        questions,
        topic: quizTopic,
        difficulty: quizDifficulty,
      });
      setAppState("quiz");
    } catch (err: any) {
      console.error("Error generating quiz:", err);
      setError(
        err?.isApiKeyError
          ? "We couldn't access the Gemini API. Please verify your API key."
          : err?.isQuotaError
            ? "API quota exceeded. Please wait a bit or check your Gemini usage limits."
            : "We couldn't generate your quiz. Please try again in a moment."
      );
      setAppState("error");
    }
  };

  const handleQuizComplete = (quizAnswers: boolean[]) => {
    setAnswers(quizAnswers);
    setAppState("results");
  };

  const handleRestart = () => {
    navigate("/");
  };

  const pageVariants = {
    initial: { opacity: 0, y: 8 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -8 },
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem-4rem)] bg-slate-950">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_55%)]" />
      <div className="mx-auto flex max-w-5xl flex-col px-4 py-8">
        {/* Back + title */}
        <div className="mb-6 flex items-center justify-between gap-4">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 text-xs text-slate-300 hover:text-cyan-300 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
          {quizData.topic && (
            <div className="flex flex-col items-end text-xs text-slate-400">
              <span className="font-semibold text-slate-100">
                {quizData.topic}
              </span>
              <span className="flex items-center gap-2 text-[11px]">
                <span className="rounded-full border border-cyan-500/40 bg-slate-900/80 px-2 py-0.5 text-cyan-200">
                  {quizData.difficulty
                    ? quizData.difficulty.charAt(0).toUpperCase() +
                    quizData.difficulty.slice(1)
                    : "Medium"}
                </span>
                <span className="text-slate-500">
                  {quizData.questions.length || 5} questions
                </span>
              </span>
            </div>
          )}
        </div>

        <main className="flex-1">
          <div className="mx-auto max-w-3xl">
            <AnimatePresence mode="wait">
              {appState === "loading" && (
                <motion.div
                  key="loading"
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden rounded-3xl border border-cyan-500/20 bg-slate-950/80 p-8 shadow-2xl backdrop-blur"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="relative mb-6">
                      <div className="h-16 w-16 rounded-full border-2 border-cyan-500/60 border-t-transparent animate-spin-slow flex items-center justify-center">
                        <Loader2 className="h-6 w-6 text-cyan-300 animate-pulse" />
                      </div>
                    </div>
                    <h2 className="text-xl font-semibold text-slate-50">
                      Spinning up your quiz session…
                    </h2>
                    <p className="mt-3 text-sm text-slate-400">
                      Gemini is generating fresh questions about{" "}
                      <span className="text-cyan-300 font-medium">
                        {topic}
                      </span>
                      .
                    </p>
                    <div className="mt-6 flex items-center gap-2 text-[11px] text-slate-500">
                      <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                      <span>Optimizing difficulty and wording for best recall.</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {appState === "error" && (
                <motion.div
                  key="error"
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden rounded-3xl border border-red-500/40 bg-slate-950/90 p-8 shadow-2xl backdrop-blur"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="mb-5 inline-flex h-16 w-16 items-center justify-center rounded-full border border-red-500/50 bg-red-500/10">
                      <XCircle className="h-8 w-8 text-red-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-slate-50">
                      Quiz generation failed.
                    </h2>
                    <p className="mt-3 text-sm text-slate-400">
                      {error ||
                        "We ran into an issue while talking to the AI. Please try again."}
                    </p>
                    <div className="mt-6 flex flex-col gap-3 w-full sm:flex-row">
                      <button
                        onClick={() => handleStartQuiz(topic, difficulty)}
                        className="flex-1 rounded-full bg-cyan-500/90 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors"
                      >
                        Retry Quiz Generation
                      </button>
                      <button
                        onClick={handleRestart}
                        className="flex-1 rounded-full border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors"
                      >
                        Back to Home
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {appState === "quiz" && (
                <motion.div
                  key="quiz"
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={{ duration: 0.3 }}
                  className="relative overflow-hidden rounded-3xl border border-cyan-500/25 bg-slate-950/80 p-6 shadow-2xl backdrop-blur"
                >
                  <Quiz
                    questions={quizData.questions}
                    onComplete={handleQuizComplete}
                  />
                </motion.div>
              )}

              {appState === "results" && (
                <motion.div
                  key="results"
                  initial="initial"
                  animate="in"
                  exit="out"
                  variants={pageVariants}
                  transition={{ duration: 0.3 }}
                >
                  <Results
                    answers={answers}
                    totalQuestions={quizData.questions.length}
                    topic={quizData.topic}
                    difficulty={quizData.difficulty}
                    onRestart={handleRestart}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>
    </div>
  );
};

export default QuizPage;
