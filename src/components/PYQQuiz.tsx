"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  RotateCcw,
  Trophy,
  Info,
} from "lucide-react";
import { PYQQuestion } from "@/types/content";
import { useStudyPreferences } from "@/lib/storage";

interface PYQQuizProps {
  questions: PYQQuestion[];
}

const OPTION_LABELS = ["A", "B", "C", "D"];

export function PYQQuiz({ questions }: PYQQuizProps) {
  const { prefs, hydrated, recordQuizAttempt, resetQuizAttempts } =
    useStudyPreferences();
  const [filter, setFilter] = useState<"all" | "Easy" | "Moderate" | "High-Yield">("all");

  const visible =
    filter === "all"
      ? questions
      : questions.filter((q) => q.difficulty === filter);

  const answeredCount = hydrated
    ? questions.filter((q) => prefs.quizAttempts[q.id]).length
    : 0;
  const correctCount = hydrated
    ? questions.filter((q) => prefs.quizAttempts[q.id]?.isCorrect).length
    : 0;
  const accuracy =
    answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <section id="pyq-practice" className="scroll-mt-24">
      <div className="mb-5 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-accent-light)] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
            Previous Year &amp; Practice Questions
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
            Test Yourself with WBCS-Style PYQs
          </h2>
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            Click an option to get instant answer feedback and explanation. Your
            attempts are automatically saved in your browser.
          </p>
        </div>

        <button
          type="button"
          onClick={() => resetQuizAttempts(questions.map((q) => q.id))}
          disabled={answeredCount === 0}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--color-ink)] transition hover:border-[var(--color-brand)] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset Quiz
        </button>
      </div>

      {/* Note about future PDF import */}
      <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-[var(--color-brand)]/20 bg-[var(--color-brand-light)]/60 p-3.5 text-xs leading-relaxed text-[var(--color-ink)]">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]" />
        <p>
          <strong>Note on PYQ PDFs:</strong> These are high-yield WBCS-style
          practice questions aligned with R.S. Sharma&apos;s Chapter 10. Share
          your WBCS PYQ book PDFs anytime to replace these with exact
          year-verified exam questions.
        </p>
      </div>

      {/* Score + Difficulty Filter Bar */}
      <div className="mb-6 flex flex-col justify-between gap-3 rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-accent-light)] text-[var(--color-accent)]">
            <Trophy className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold text-[var(--color-ink)]">
              Score: {correctCount} / {questions.length}{" "}
              <span className="font-normal text-[var(--color-ink-muted)]">
                ({answeredCount} attempted{answeredCount > 0 ? `, ${accuracy}% accuracy` : ""})
              </span>
            </p>
            <div className="mt-1.5 h-1.5 w-44 overflow-hidden rounded-full bg-[var(--color-surface-warm)]">
              <div
                className="h-full rounded-full bg-[var(--color-brand)] transition-all duration-300"
                style={{
                  width: `${
                    questions.length > 0
                      ? (answeredCount / questions.length) * 100
                      : 0
                  }%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["all", "Easy", "Moderate", "High-Yield"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setFilter(lvl)}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                filter === lvl
                  ? "bg-[var(--color-brand)] text-white"
                  : "bg-[var(--color-surface-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {lvl === "all" ? "All" : lvl}
            </button>
          ))}
        </div>
      </div>

      {/* Question Cards */}
      <div className="grid gap-3 sm:gap-4 xl:grid-cols-2">
        {visible.map((q, idx) => {
          const attempt = hydrated ? prefs.quizAttempts[q.id] : undefined;
          const isAnswered = Boolean(attempt);

          return (
            <article
              key={q.id}
              className="flex flex-col rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-xs sm:rounded-2xl sm:p-5"
            >
              <div className="mb-3 flex flex-wrap items-center gap-2 text-xs">
                <span className="rounded-md bg-[var(--color-surface-warm)] px-2 py-0.5 font-bold text-[var(--color-ink)]">
                  Q{idx + 1}
                </span>
                <span className="rounded-md bg-[var(--color-brand-light)] px-2 py-0.5 font-semibold text-[var(--color-brand)]">
                  {q.examTag}
                </span>
                <span className="rounded-md border border-[var(--color-border-soft)] px-2 py-0.5 font-medium text-[var(--color-ink-muted)]">
                  {q.difficulty}
                </span>
              </div>

              <h3 className="text-sm font-semibold leading-snug text-[var(--color-ink)] sm:text-base lg:text-lg">
                {q.question}
              </h3>

              <div className="mt-3 grid gap-2 sm:mt-4 sm:grid-cols-2 sm:gap-2.5">
                {q.options.map((opt, optIdx) => {
                  const isSelected = attempt?.selectedIndex === optIdx;
                  const isCorrectOpt = q.correctIndex === optIdx;

                  let styleClass =
                    "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-brand)] hover:bg-[var(--color-brand-light)]/40";

                  if (isAnswered) {
                    if (isCorrectOpt) {
                      styleClass =
                        "border-[var(--color-success)] bg-[var(--color-success-light)] text-[var(--color-success)] font-semibold";
                    } else if (isSelected && !isCorrectOpt) {
                      styleClass =
                        "border-[var(--color-danger)] bg-[var(--color-danger-light)] text-[var(--color-danger)]";
                    } else {
                      styleClass =
                        "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink-muted)] opacity-75";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        recordQuizAttempt(
                          q.id,
                          optIdx,
                          optIdx === q.correctIndex
                        )
                      }
                      className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-left text-xs transition sm:gap-3 sm:rounded-xl sm:px-3.5 sm:py-2.5 sm:text-sm ${styleClass}`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-current/25 text-xs font-bold">
                          {OPTION_LABELS[optIdx]}
                        </span>
                        <span>{opt}</span>
                      </span>
                      {isAnswered && isCorrectOpt && (
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                      )}
                      {isAnswered && isSelected && !isCorrectOpt && (
                        <XCircle className="h-4 w-4 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-4 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-4 text-sm leading-relaxed text-[var(--color-ink)]">
                  <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[var(--color-brand)]">
                    Explanation
                  </p>
                  <p>{q.explanation}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
