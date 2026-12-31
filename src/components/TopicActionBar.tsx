"use client";

import { useEffect } from "react";
import { Bookmark, BookmarkCheck, CheckCircle2, Circle } from "lucide-react";
import { useStudyPreferences } from "@/lib/storage";

interface TopicActionBarProps {
  storageKey: string;
  path: string;
  title: string;
  examName: string;
}

export function TopicActionBar({
  storageKey,
  path,
  title,
  examName,
}: TopicActionBarProps) {
  const {
    prefs,
    hydrated,
    toggleBookmark,
    toggleCompleted,
    setLastVisited,
  } = useStudyPreferences();

  useEffect(() => {
    if (!hydrated) return;
    if (prefs.lastVisited?.path === path) return;
    setLastVisited({
      path,
      title,
      examName,
      visitedAt: new Date().toISOString(),
    });
  }, [hydrated, path, title, examName, prefs.lastVisited?.path, setLastVisited]);

  const isBookmarked = hydrated && prefs.bookmarks.includes(storageKey);
  const isCompleted = hydrated && prefs.completedTopics.includes(storageKey);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        onClick={() => toggleBookmark(storageKey)}
        title={isBookmarked ? "Bookmarked (saved locally)" : "Bookmark Topic"}
        className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 ${
          isBookmarked
            ? "border-[var(--color-accent)] bg-[var(--color-accent-light)] text-[var(--color-accent)]"
            : "border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-accent)]"
        }`}
      >
        {isBookmarked ? (
          <BookmarkCheck className="h-3.5 w-3.5" />
        ) : (
          <Bookmark className="h-3.5 w-3.5" />
        )}
        <span className="hidden sm:inline">
          {isBookmarked ? "Bookmarked" : "Bookmark"}
        </span>
      </button>

      <button
        type="button"
        onClick={() => toggleCompleted(storageKey)}
        title={isCompleted ? "Marked Complete" : "Mark as Completed"}
        className={`inline-flex items-center gap-1 rounded-lg border px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 ${
          isCompleted
            ? "border-[var(--color-success)] bg-[var(--color-success-light)] text-[var(--color-success)]"
            : "border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-success)]"
        }`}
      >
        {isCompleted ? (
          <CheckCircle2 className="h-3.5 w-3.5" />
        ) : (
          <Circle className="h-3.5 w-3.5" />
        )}
        <span className="hidden sm:inline">
          {isCompleted ? "Done" : "Mark Done"}
        </span>
      </button>
    </div>
  );
}
