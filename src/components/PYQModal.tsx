"use client";

import { useEffect, useState } from "react";
import { ClipboardCheck, Trophy, X } from "lucide-react";
import { PYQQuestion } from "@/types/content";
import { useStudyPreferences } from "@/lib/storage";
import { PYQQuiz } from "@/components/PYQQuiz";

interface PYQModalTriggerProps {
  questions: PYQQuestion[];
  topicTitle: string;
  variant?: "header" | "card";
}

export function PYQModalTrigger({
  questions,
  topicTitle,
  variant = "header",
}: PYQModalTriggerProps) {
  const [open, setOpen] = useState(false);
  const { prefs, hydrated } = useStudyPreferences();

  const answeredCount = hydrated
    ? questions.filter((q) => prefs.quizAttempts[q.id]).length
    : 0;
  const correctCount = hydrated
    ? questions.filter((q) => prefs.quizAttempts[q.id]?.isCorrect).length
    : 0;

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {variant === "header" ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[var(--color-brand)] px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs transition hover:bg-[var(--color-brand-dark)] sm:px-3 sm:py-1.5 sm:text-xs"
        >
          <ClipboardCheck className="h-3.5 w-3.5" />
          <span>PYQ ({questions.length})</span>
          {answeredCount > 0 && (
            <span className="rounded bg-white/20 px-1 py-0.5 text-[10px] font-bold">
              {correctCount}/{questions.length}
            </span>
          )}
        </button>
      ) : (
        <section
          id="pyq-practice"
          className="rounded-2xl border border-[var(--color-brand)]/30 bg-gradient-to-r from-[var(--color-brand-light)]/80 via-[var(--color-surface)] to-[var(--color-accent-light)]/60 p-5 shadow-xs sm:p-6"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-brand)] text-white">
                <Trophy className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-serif text-lg font-bold text-[var(--color-ink)] sm:text-xl">
                  Ready to Test Your Knowledge?
                </h2>
                <p className="mt-0.5 text-xs text-[var(--color-ink-muted)] sm:text-sm">
                  Open the focused PYQ modal with {questions.length} WBCS-style
                  questions, instant feedback, and explanations.
                  {answeredCount > 0 && (
                    <strong className="ml-1 text-[var(--color-brand)]">
                      Last score: {correctCount}/{questions.length}
                    </strong>
                  )}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--color-brand)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--color-brand-dark)]"
            >
              <ClipboardCheck className="h-4 w-4" />
              Launch PYQ Modal
            </button>
          </div>
        </section>
      )}

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={`PYQ Quiz: ${topicTitle}`}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close PYQ quiz modal"
            onClick={() => setOpen(false)}
            className="animate-sfj-fade fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />

          {/* Modal Panel */}
          <div className="animate-sfj-modal relative z-10 flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] shadow-2xl">
            {/* Fixed Modal Header */}
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-border-soft)] bg-[var(--color-surface)] px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)] sm:text-[11px]">
                  PYQ Practice Modal
                </p>
                <h2 className="truncate font-serif text-base font-bold text-[var(--color-ink)] sm:text-lg">
                  {topicTitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close modal"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] text-[var(--color-ink)] transition hover:border-[var(--color-brand)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Quiz Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6">
              <PYQQuiz questions={questions} />
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between gap-2 border-t border-[var(--color-border-soft)] bg-[var(--color-surface)] px-4 py-2.5 text-xs text-[var(--color-ink-muted)] sm:px-6">
              <span>Press Esc or click outside to return to your notes</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg bg-[var(--color-surface-warm)] px-3 py-1.5 font-semibold text-[var(--color-ink)] transition hover:bg-[var(--color-border-soft)]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
