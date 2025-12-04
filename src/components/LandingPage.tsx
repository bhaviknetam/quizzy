import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Brain,
  Sparkles,
  BookOpen,
  Target,
  Trophy,
  Zap,
  ArrowRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: <Sparkles className="w-5 h-5" />,
    title: "AI-Curated Questions",
    description:
      "Every question is crafted in real-time by Gemini AI based on your chosen topic.",
  },
  {
    icon: <Target className="w-5 h-5" />,
    title: "Adaptive Difficulty",
    description:
      "Dial the challenge level from easy warm-ups to expert-only deep dives.",
  },
  {
    icon: <BookOpen className="w-5 h-5" />,
    title: "Any Domain",
    description:
      "Tech, history, science, finance, pop culture—if you can name it, you can quiz it.",
  },
  {
    icon: <Trophy className="w-5 h-5" />,
    title: "Instant Insight",
    description:
      "Review performance and get AI-generated feedback tailored to your results.",
  },
];

const howToUse = [
  {
    step: "01",
    title: "Define Your Arena",
    description:
      "Type any topic or concept you want to be challenged on—broad or laser-focused.",
  },
  {
    step: "02",
    title: "Select Challenge Level",
    description:
      "Choose Easy, Medium, or Hard to match your confidence and curiosity.",
  },
  {
    step: "03",
    title: "Engage the Quiz Engine",
    description:
      "Gemini generates a fresh set of questions just for you. No two runs are the same.",
  },
  {
    step: "04",
    title: "Debrief & Improve",
    description:
      "View your score, read feedback, and decide your next training run.",
  },
];

const LandingPage = () => {
  const navigate = useNavigate();

  const [topicInput, setTopicInput] = useState("");
  const [difficulty, setDifficulty] = useState("medium");

  const startQuiz = () => {
    if (!topicInput.trim()) {
      return alert("Please enter a topic before starting your quiz!");
    }

    navigate("/quiz", {
      state: { topic: topicInput.trim(), difficulty },
    });
  };

  return (
    <div className="relative min-h-screen bg-slate-950 text-slate-100 overflow-hidden">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 
          bg-[radial-gradient(circle_at_top,_rgba(34,211,238,0.18),_transparent_55%), 
          radial-gradient(circle_at_bottom_left,_rgba(56,189,248,0.13),_transparent_55%)]" />
        <div className="absolute inset-0 
          bg-[linear-gradient(to_right,_rgba(148,163,184,0.12)_1px,_transparent_1px),
          linear-gradient(to_bottom,_rgba(148,163,184,0.12)_1px,_transparent_1px)]
          bg-[size:80px_80px]" />
      </div>

      {/* Hero section */}
      <section className="relative mx-auto max-w-6xl px-4 pt-20 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex mb-6 items-center gap-2 rounded-full border border-cyan-500/30 bg-slate-900/70 px-3 py-1 text-[10px] font-semibold tracking-[0.25em] uppercase"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.8)] animate-pulse" />
          AI-Driven Knowledge Console
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-semibold leading-tight tracking-tight text-slate-50"
        >
          Turn{" "}
          <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
            curiosity
          </span>{" "}
          into measurable skill.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-4 max-w-xl text-sm text-slate-300"
        >
          Quizzy is your personal AI console for analyzing what you know,
          uncovering blind spots, and leveling up—one challenge at a time.
        </motion.p>

        {/* Cyber Console Input Panel */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="relative w-full mt-10 max-w-lg rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-6 backdrop-blur-xl shadow-[0_0_30px_rgba(34,211,238,0.15)]"
        >
          <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-br from-cyan-500/30 to-emerald-400/20 blur-2xl opacity-60 pointer-events-none" />

          <div className="space-y-6 relative">
            {/* Topic Input */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-cyan-200">
                Topic
              </label>
              <input
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                placeholder="e.g., Quantum Physics, World War 2, Neural Networks..."
                className="w-full rounded-xl border border-cyan-500/40 bg-slate-950/60 px-4 py-3 text-sm text-cyan-100 placeholder:text-slate-500 
                  focus:border-cyan-300 outline-none transition-all"
              />
            </div>

            {/* Difficulty */}
            <div className="space-y-2">
              <label className="text-xs uppercase tracking-[0.2em] text-cyan-200">
                Difficulty
              </label>
              <div className="grid grid-cols-3 gap-3">
                {["easy", "medium", "hard"].map((level) => (
                  <button
                    key={level}
                    onClick={() => setDifficulty(level)}
                    className={`rounded-xl border px-3 py-2 text-sm transition-all ${difficulty === level
                      ? "border-cyan-400 bg-cyan-500/20 text-cyan-200 shadow-[0_0_18px_rgba(34,211,238,0.45)]"
                      : "border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/40 hover:text-cyan-200"
                      }`}
                  >
                    {level.charAt(0).toUpperCase() + level.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Start Quiz Button */}
            <button
              onClick={startQuiz}
              className="group w-full rounded-xl border border-cyan-400/80 bg-gradient-to-r from-cyan-500/20 via-sky-500/10 to-emerald-400/20 
                py-3 text-sm font-semibold text-cyan-50 shadow-[0_0_22px_rgba(34,211,238,0.4)] 
                hover:from-cyan-400/30 hover:to-emerald-400/30 hover:border-cyan-300 transition-all flex items-center justify-center"
            >
              Start AI-Generated Quiz
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="relative border-t border-cyan-500/10 bg-slate-950/90">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-10 text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold">
              Why use an{" "}
              <span className="text-cyan-300">AI quiz engine</span>?
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              A smarter way to strengthen recall, uncover weaknesses, and grow.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="group rounded-xl border border-slate-800 bg-slate-900/70 p-5 shadow-md hover:border-cyan-400/40 hover:shadow-[0_0_25px_rgba(34,211,238,0.15)] transition-all"
              >
                <div className="mb-4 inline-flex items-center justify-center rounded-xl border border-cyan-500/40 bg-cyan-500/10 p-2 text-cyan-300">
                  {feature.icon}
                </div>
                <h3 className="text-sm font-semibold text-slate-50">
                  {feature.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How-to Section */}
      <section className="relative border-t border-cyan-500/10 bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="mb-10 text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-semibold">
              Built for focused micro-learning.
            </h2>
            <p className="mt-2 text-sm text-slate-400">
              Four steps to transform curiosity into structured knowledge.
            </p>
          </motion.div>

          <div className="space-y-8">
            {howToUse.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: i % 2 ? 20 : -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 shadow-md"
              >
                <p className="text-[11px] font-semibold text-cyan-300 uppercase tracking-[0.2em]">
                  Step {step.step}
                </p>
                <h3 className="text-sm font-semibold mt-2 text-slate-100">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative border-t border-cyan-500/10 bg-slate-950">
        <div className="mx-auto max-w-4xl px-4 py-14 text-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-2xl sm:text-3xl font-semibold">
              Ready to plug your mind into an{" "}
              <span className="text-cyan-300">AI testbench</span>?
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              Start a session and reveal what you really know.
            </p>

            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="mt-6 group inline-flex items-center justify-center rounded-full border border-cyan-400/80 bg-cyan-500/10 px-6 py-3 text-sm font-semibold text-cyan-50 hover:bg-cyan-500/20 transition-all"
            >
              Scroll to Top
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
