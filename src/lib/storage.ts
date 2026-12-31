"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

export type ReadingTheme = "light" | "dark";
export type FontScale = "sm" | "md" | "lg";
export type Language = "en" | "bn";

export interface QuizAttempt {
  selectedIndex: number;
  isCorrect: boolean;
  answeredAt: string;
}

export interface StudyPreferences {
  selectedExamSlug: string;
  theme: ReadingTheme;
  fontScale: FontScale;
  lang: Language;
  bookmarks: string[];
  completedTopics: string[];
  quizAttempts: Record<string, QuizAttempt>;
  lastVisited: {
    path: string;
    title: string;
    examName: string;
    visitedAt: string;
  } | null;
}

const STORAGE_KEY = "studyforjobs_prefs_v1";
const PREFS_EVENT = "sfj:prefs-changed";

export const DEFAULT_PREFS: StudyPreferences = {
  selectedExamSlug: "wbcs",
  theme: "light",
  fontScale: "md",
  lang: "en",
  bookmarks: [],
  completedTopics: [],
  quizAttempts: {},
  lastVisited: null,
};

const FONT_SCALE_MAP: Record<FontScale, string> = {
  sm: "0.9375rem",
  md: "1.03125rem",
  lg: "1.125rem",
};

function applyDocumentPrefs(prefs: StudyPreferences) {
  if (typeof document === "undefined") return;
  document.documentElement.setAttribute("data-theme", prefs.theme);
  document.documentElement.lang = prefs.lang === "bn" ? "bn" : "en";
  document.documentElement.style.setProperty(
    "--reading-font-size",
    FONT_SCALE_MAP[prefs.fontScale]
  );
}

export function readPreferences(): StudyPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<StudyPreferences>;
    return {
      ...DEFAULT_PREFS,
      ...parsed,
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      completedTopics: Array.isArray(parsed.completedTopics)
        ? parsed.completedTopics
        : [],
      quizAttempts:
        parsed.quizAttempts && typeof parsed.quizAttempts === "object"
          ? parsed.quizAttempts
          : {},
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

let cachedSnapshot: StudyPreferences = DEFAULT_PREFS;
let snapshotInitialized = false;
const listeners = new Set<() => void>();

function notifyListeners() {
  for (const listener of listeners) listener();
}

function getSnapshot(): StudyPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  if (!snapshotInitialized) {
    cachedSnapshot = readPreferences();
    snapshotInitialized = true;
  }
  return cachedSnapshot;
}

function getServerSnapshot(): StudyPreferences {
  return DEFAULT_PREFS;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function writePreferences(prefs: StudyPreferences) {
  if (typeof window === "undefined") return;
  cachedSnapshot = prefs;
  snapshotInitialized = true;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
  applyDocumentPrefs(prefs);
  notifyListeners();
}

export function topicKey(
  examSlug: string,
  subjectSlug: string,
  moduleSlug: string,
  topicSlug: string
) {
  return `${examSlug}/${subjectSlug}/${moduleSlug}/${topicSlug}`;
}

export function useStudyPreferences() {
  const prefs = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = readPreferences();
    cachedSnapshot = stored;
    snapshotInitialized = true;
    applyDocumentPrefs(stored);
    setHydrated(true);

    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        const next = readPreferences();
        cachedSnapshot = next;
        applyDocumentPrefs(next);
        notifyListeners();
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const update = useCallback(
    (updater: (prev: StudyPreferences) => StudyPreferences) => {
      const current = getSnapshot();
      const next = updater(current);
      writePreferences(next);
    },
    []
  );

  const toggleTheme = useCallback(() => {
    update((prev) => ({
      ...prev,
      theme: prev.theme === "light" ? "dark" : "light",
    }));
  }, [update]);

  const setFontScale = useCallback(
    (fontScale: FontScale) => {
      update((prev) => ({ ...prev, fontScale }));
    },
    [update]
  );

  const setLang = useCallback(
    (lang: Language) => {
      update((prev) => ({ ...prev, lang }));
    },
    [update]
  );

  const setSelectedExam = useCallback(
    (selectedExamSlug: string) => {
      update((prev) => ({ ...prev, selectedExamSlug }));
    },
    [update]
  );

  const toggleBookmark = useCallback(
    (key: string) => {
      update((prev) => {
        const exists = prev.bookmarks.includes(key);
        return {
          ...prev,
          bookmarks: exists
            ? prev.bookmarks.filter((b) => b !== key)
            : [key, ...prev.bookmarks],
        };
      });
    },
    [update]
  );

  const toggleCompleted = useCallback(
    (key: string) => {
      update((prev) => {
        const exists = prev.completedTopics.includes(key);
        return {
          ...prev,
          completedTopics: exists
            ? prev.completedTopics.filter((c) => c !== key)
            : [key, ...prev.completedTopics],
        };
      });
    },
    [update]
  );

  const recordQuizAttempt = useCallback(
    (questionId: string, selectedIndex: number, isCorrect: boolean) => {
      update((prev) => ({
        ...prev,
        quizAttempts: {
          ...prev.quizAttempts,
          [questionId]: {
            selectedIndex,
            isCorrect,
            answeredAt: new Date().toISOString(),
          },
        },
      }));
    },
    [update]
  );

  const resetQuizAttempts = useCallback(
    (questionIds: string[]) => {
      update((prev) => {
        const nextAttempts = { ...prev.quizAttempts };
        for (const id of questionIds) {
          delete nextAttempts[id];
        }
        return { ...prev, quizAttempts: nextAttempts };
      });
    },
    [update]
  );

  const setLastVisited = useCallback(
    (entry: NonNullable<StudyPreferences["lastVisited"]>) => {
      update((prev) => ({ ...prev, lastVisited: entry }));
    },
    [update]
  );

  return {
    prefs,
    hydrated,
    toggleTheme,
    setFontScale,
    setLang,
    setSelectedExam,
    toggleBookmark,
    toggleCompleted,
    recordQuizAttempt,
    resetQuizAttempts,
    setLastVisited,
  };
}
