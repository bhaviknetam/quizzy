import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import QuizPage from "./components/QuizPage";
import "./index.css";

/**
 * Main application component that sets up routing for the quiz application.
 * Futuristic dark AI layout with global header/footer.
 */
function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
        {/* Header */}
        <header className="border-b border-cyan-500/20 bg-slate-950/80 backdrop-blur">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-cyan-400 to-emerald-400 opacity-80 blur-sm group-hover:blur group-hover:opacity-100 transition-all" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-xs font-bold tracking-widest text-slate-900">
                    AI
                  </span>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold tracking-tight">
                  Quizzy
                </span>
                <span className="text-[11px] uppercase tracking-[0.2em] text-slate-400">
                  AI Knowledge Console
                </span>
              </div>
            </Link>
          </div>
        </header>

        {/* Main */}
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/quiz" element={<QuizPage />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-cyan-500/10 bg-slate-950/90 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-slate-500 md:flex-row">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="text-slate-200">Quizzy</span>. All rights
              reserved.
            </p>
            <p className="flex items-center gap-1 text-[11px]">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.8)]" />
              Supercharged by{" "}
              <span className="font-semibold text-cyan-300">Gemini AI</span>
            </p>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
