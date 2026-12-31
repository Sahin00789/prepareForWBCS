"use client";

import { useEffect, useState } from "react";
import { BookOpen, Clock, PanelLeft, Target } from "lucide-react";
import { Topic } from "@/types/content";
import { useStudyPreferences } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TopicActionBar } from "@/components/TopicActionBar";
import { PYQModalTrigger } from "@/components/PYQModal";

interface TopicTopBannerProps {
  examName: string;
  examSlug: string;
  subjectTitle: string;
  subjectSlug: string;
  moduleTitle: string;
  path: string;
  storageKey: string;
  topicEn: Topic;
  topicBn?: Partial<Topic>;
}

export function TopicTopBanner({
  examName,
  examSlug,
  subjectTitle,
  subjectSlug,
  moduleTitle,
  path,
  storageKey,
  topicEn,
  topicBn,
}: TopicTopBannerProps) {
  const { prefs, hydrated } = useStudyPreferences();
  const [progress, setProgress] = useState(0);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const isBn = hydrated && prefs.lang === "bn" && Boolean(topicBn);
  const t = UI_TEXT[hydrated ? prefs.lang : "en"];
  const topic: Topic = isBn ? { ...topicEn, ...topicBn } : topicEn;

  useEffect(() => {
    const onProgress = (e: Event) => {
      const pct = (e as CustomEvent<{ progress: number }>).detail?.progress;
      if (typeof pct === "number") setProgress(pct);
    };
    const onSyllabusState = (e: Event) => {
      const collapsed = (e as CustomEvent<{ desktopCollapsed: boolean }>).detail
        ?.desktopCollapsed;
      if (typeof collapsed === "boolean") setDesktopCollapsed(collapsed);
    };
    window.addEventListener("sfj:reading-progress", onProgress);
    window.addEventListener("sfj:syllabus-state", onSyllabusState);
    return () => {
      window.removeEventListener("sfj:reading-progress", onProgress);
      window.removeEventListener("sfj:syllabus-state", onSyllabusState);
    };
  }, []);

  return (
    <div className="sticky top-[52px] z-30 w-full border-b border-[var(--color-border-soft)] bg-[var(--color-surface)]/95 px-3 py-2 backdrop-blur sm:top-[60px] sm:px-5 lg:static lg:z-auto lg:bg-[var(--color-surface)] lg:px-6 lg:backdrop-blur-none">
      <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3">
        <div className="flex min-w-0 flex-1 items-start gap-2 sm:items-center sm:gap-2.5">
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new CustomEvent("sfj:toggle-syllabus"))
            }
            aria-label={t.syllabusBtn}
            title={t.showSyllabus}
            className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] text-[var(--color-brand)] transition hover:border-[var(--color-brand)] sm:mt-0 sm:h-8 sm:w-8 ${
              desktopCollapsed ? "lg:flex" : "lg:hidden"
            }`}
          >
            <PanelLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          </button>

          <div className="min-w-0 flex-1">
            <div className="mb-0.5 overflow-x-auto whitespace-nowrap [&>nav]:mb-0 [&_ol]:flex-nowrap">
              <Breadcrumbs
                items={[
                  { label: isBn ? "হোম" : "Home", href: "/" },
                  { label: examName, href: `/exams/${examSlug}` },
                  { label: subjectTitle, href: `/exams/${examSlug}/${subjectSlug}` },
                  { label: moduleTitle },
                  { label: topic.shortTitle },
                ]}
              />
            </div>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
              <h1 className="font-serif text-[15px] font-black leading-snug text-[var(--color-ink)] sm:text-lg xl:text-xl">
                {topic.title}
              </h1>
              <span className="hidden rounded-full bg-[var(--color-accent-light)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-accent)] sm:inline-flex">
                <Target className="mr-1 h-3 w-3" />
                {topic.weightage}
              </span>
              <span className="hidden items-center gap-0.5 text-[10px] font-medium text-[var(--color-ink-muted)] md:inline-flex">
                <Clock className="h-3 w-3" />
                {topic.readTimeMinutes} {isBn ? "মিনিট পাঠ" : "min read"}
              </span>
              <span className="hidden items-center gap-1 text-[10px] font-medium text-[var(--color-ink-muted)] xl:inline-flex">
                <BookOpen className="h-3 w-3 text-[var(--color-brand)]" />
                {topic.chapterRef}
              </span>
            </div>
          </div>
        </div>

        <div className="flex shrink-0 items-center justify-between gap-2 border-t border-[var(--color-border-soft)]/70 pt-1.5 sm:justify-end sm:border-t-0 sm:pt-0">
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[var(--color-ink-muted)] sm:hidden">
            <span className="rounded-full bg-[var(--color-accent-light)] px-2 py-0.5 text-[var(--color-accent)]">
              {topic.weightage}
            </span>
            <span>{topic.readTimeMinutes}m</span>
          </div>
          <div className="flex items-center gap-1.5">
            <TopicActionBar
              storageKey={storageKey}
              path={path}
              title={topic.shortTitle}
              examName={examName}
            />
            <PYQModalTrigger
              questions={topic.pyqs}
              topicTitle={topic.shortTitle}
              variant="header"
            />
          </div>
        </div>
      </div>

      {/* Ultra-thin gradient scroll completion progress bar */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] bg-[var(--color-border-soft)]/50"
      >
        <div
          className="h-full bg-gradient-to-r from-[var(--color-brand)] via-[#0ea5e9] to-[var(--color-accent)] transition-[width] duration-150 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
