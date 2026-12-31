"use client";

import Link from "next/link";
import { ArrowRight, BookmarkCheck, CheckCircle2, History } from "lucide-react";
import { useStudyPreferences } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";

export function ResumeBanner() {
  const { prefs, hydrated } = useStudyPreferences();

  if (!hydrated) return null;
  const t = UI_TEXT[prefs.lang];

  const hasActivity =
    prefs.lastVisited ||
    prefs.bookmarks.length > 0 ||
    prefs.completedTopics.length > 0;

  if (!hasActivity) return null;

  const quizTotal = Object.keys(prefs.quizAttempts).length;
  const quizCorrect = Object.values(prefs.quizAttempts).filter(
    (a) => a.isCorrect
  ).length;

  return (
    <section
      id="study-tracker"
      className="mb-6 w-full px-3 sm:mb-8 sm:px-5 lg:px-8 xl:px-10"
    >
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/70 p-3.5 sm:flex-row sm:items-center sm:gap-4 sm:rounded-2xl sm:p-5">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-brand)] text-white">
            <History className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-brand)]">
              {t.savedInBrowser}
            </p>
            {prefs.lastVisited ? (
              <p className="mt-0.5 text-sm font-semibold text-[var(--color-ink)]">
                {t.continueLabel}: {prefs.lastVisited.title} ({prefs.lastVisited.examName})
              </p>
            ) : (
              <p className="mt-0.5 text-sm font-semibold text-[var(--color-ink)]">
                {t.savedInBrowser}
              </p>
            )}
            <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs text-[var(--color-ink-muted)]">
              <span className="inline-flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-success)]" />
                {prefs.completedTopics.length} {t.completed}
              </span>
              <span className="inline-flex items-center gap-1">
                <BookmarkCheck className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                {prefs.bookmarks.length} {t.bookmarked}
              </span>
              {quizTotal > 0 && (
                <span>
                  PYQ score: {quizCorrect}/{quizTotal}
                </span>
              )}
            </div>
          </div>
        </div>

        {prefs.lastVisited && (
          <Link
            href={prefs.lastVisited.path}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--color-brand)] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[var(--color-brand-dark)]"
          >
            {t.resumeTopic}
            <ArrowRight className="h-4 w-4" />
          </Link>
        )}
      </div>
    </section>
  );
}
