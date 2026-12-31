"use client";

import { useState, useEffect, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Lock,
  PanelLeftClose,
  X,
} from "lucide-react";
import { EXAMS } from "@/data/exams";
import { useStudyPreferences } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";

interface SidebarTreeProps {
  onNavigate?: () => void;
}

type LevelStyle = CSSProperties;

function levelStyle(prefix: "tree-mod" | "tree-topic", index: number): LevelStyle {
  const colorIndex = prefix === "tree-mod" ? index % 3 : index % 4;
  return {
    "--lvl-bg": `var(--${prefix}-${colorIndex}-bg)`,
    "--lvl-border": `var(--${prefix}-${colorIndex}-border)`,
    "--lvl-strong": `var(--${prefix}-${colorIndex}-strong)`,
    "--lvl-text": `var(--${prefix}-${colorIndex}-text)`,
  } as LevelStyle;
}

// Main subject = Violet | Sub-subjects = Blue / Gold / Emerald | Topics = Cyan / Teal
const MAIN_SUBJECT_STYLE: LevelStyle = {
  "--lvl-bg": "var(--tree-main-bg)",
  "--lvl-border": "var(--tree-main-border)",
  "--lvl-strong": "var(--tree-main-strong)",
  "--lvl-text": "var(--tree-main-text)",
} as LevelStyle;

const MODULE_STYLES = [0, 1, 2].map((i) => levelStyle("tree-mod", i));
const TOPIC_STYLES = [0, 1, 2, 3].map((i) => levelStyle("tree-topic", i));

function SidebarTree({ onNavigate }: SidebarTreeProps) {
  const pathname = usePathname();
  const { prefs, hydrated } = useStudyPreferences();

  // All subjects, sub-subjects and topics start expanded.
  const [openSubjects, setOpenSubjects] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      EXAMS.flatMap((exam) =>
        exam.subjects.map((subject) => [`${exam.slug}/${subject.slug}`, true])
      )
    )
  );
  const [openModules, setOpenModules] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      EXAMS.flatMap((exam) =>
        exam.subjects.flatMap((subject) =>
          subject.modules.map((mod) => [
            `${exam.slug}/${subject.slug}/${mod.slug}`,
            true,
          ])
        )
      )
    )
  );

  const segments = pathname.split("/").filter(Boolean);
  // Route shape: /exams/[exam]/[subject]/[module]/[topic]
  const activeExamSlug = segments[0] === "exams" ? segments[1] : undefined;
  const activeSubjectSlug = segments[0] === "exams" ? segments[2] : undefined;

  const visibleExams = activeExamSlug
    ? EXAMS.filter((e) => e.slug === activeExamSlug)
    : EXAMS;

  const toggleSubject = (key: string) =>
    setOpenSubjects((prev) => ({ ...prev, [key]: !prev[key] }));
  const toggleModule = (key: string) =>
    setOpenModules((prev) => ({ ...prev, [key]: !prev[key] }));

  return (
    <div className="space-y-4">
      {activeExamSlug && activeSubjectSlug && (
        <div className="flex items-center border-b border-[var(--color-border-soft)] pb-2.5 text-xs font-semibold">
          <Link
            href="/"
            onClick={onNavigate}
            className="text-[var(--color-brand)] transition hover:underline"
          >
            &larr; All WBCS Subjects
          </Link>
        </div>
      )}

      {visibleExams.map((exam) => {
        const examHref = `/exams/${exam.slug}`;
        const isExamActive = pathname === examHref;
        const isReady = exam.status === "ready";
        const visibleSubjects = activeSubjectSlug
          ? exam.subjects.filter((s) => s.slug === activeSubjectSlug)
          : exam.subjects;

        return (
          <div key={exam.slug}>
            {isReady ? (
              <Link
                href={examHref}
                onClick={onNavigate}
                className={`mb-2 flex items-center justify-between rounded-lg px-2.5 py-1.5 text-sm font-black uppercase tracking-wide transition ${
                  isExamActive
                    ? "bg-[var(--color-brand-light)] text-[var(--color-brand)]"
                    : "text-[var(--color-ink)] hover:bg-[var(--color-surface-warm)]"
                }`}
              >
                <span>{exam.name}</span>
                <span className="rounded-full bg-[var(--color-success-light)] px-2 py-0.5 text-[11px] font-bold normal-case tracking-normal text-[var(--color-success)]">
                  Active
                </span>
              </Link>
            ) : (
              <div className="mb-1 flex items-center justify-between px-2.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--color-ink-muted)]/70">
                <span>{exam.name}</span>
                <span className="text-[11px] font-normal">Soon</span>
              </div>
            )}

            {isReady && (
              <div className="space-y-2.5">
                {visibleSubjects.map((subject) => {
                  const subKey = `${exam.slug}/${subject.slug}`;
                  const subHref = `/exams/${exam.slug}/${subject.slug}`;
                  const isSubActive = pathname === subHref;
                  const isOpen = openSubjects[subKey] ?? true;
                  const topicCount = subject.modules.reduce(
                    (sum, mod) => sum + mod.topics.length,
                    0
                  );

                  if (subject.status !== "ready") {
                    return (
                      <div
                        key={subject.slug}
                        className="flex items-center justify-between rounded-lg px-2.5 py-1.5 text-[13px] text-[var(--color-ink-muted)]/70"
                      >
                        <span>{subject.title}</span>
                        <Lock className="h-3.5 w-3.5 opacity-60" />
                      </div>
                    );
                  }

                  return (
                    <div key={subject.slug} style={MAIN_SUBJECT_STYLE}>
                      {/* LEVEL 1 — Main subject card (Violet) */}
                      <div
                        className={`flex items-center gap-1.5 rounded-xl border border-[var(--lvl-border)] border-l-4 border-l-[var(--lvl-strong)] bg-[var(--lvl-bg)] px-2 py-1.5 ${
                          isSubActive ? "ring-1 ring-[var(--lvl-strong)]" : ""
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => toggleSubject(subKey)}
                          aria-expanded={isOpen}
                          aria-label={`Toggle ${subject.title}`}
                          className="flex h-7 w-6 shrink-0 items-center justify-center rounded-md text-[var(--lvl-text)] transition hover:bg-[var(--lvl-strong)]/10"
                        >
                          {isOpen ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </button>
                        <Link
                          href={subHref}
                          onClick={onNavigate}
                          className="min-w-0 flex-1 text-[15px] font-black leading-tight text-[var(--lvl-text)] transition hover:underline"
                        >
                          {subject.title}
                        </Link>
                        <span className="shrink-0 rounded-full bg-[var(--color-surface)] px-2 py-0.5 text-[10px] font-bold text-[var(--lvl-text)] ring-1 ring-[var(--lvl-border)]">
                          {topicCount}
                        </span>
                      </div>

                      {/* Tree rail from Main Subject down to Sub-subjects */}
                      {isOpen && (
                        <div className="relative ml-3 mt-2 space-y-2 border-l-2 border-[var(--lvl-border)] pl-3">
                          {subject.modules.map((mod, modIndex) => {
                            const modKey = `${subKey}/${mod.slug}`;
                            const modOpen = openModules[modKey] ?? true;
                            const modStyle =
                              MODULE_STYLES[modIndex % MODULE_STYLES.length];

                            return (
                              <div
                                key={mod.slug}
                                style={modStyle}
                                className="relative"
                              >
                                {/* Horizontal branch connector */}
                                <span
                                  aria-hidden="true"
                                  className="pointer-events-none absolute -left-3 top-[14px] h-0.5 w-3 bg-[var(--lvl-border)]"
                                />

                                {/* LEVEL 2 — Sub-subject header */}
                                <button
                                  type="button"
                                  onClick={() => toggleModule(modKey)}
                                  aria-expanded={modOpen}
                                  className="flex w-full items-center gap-2 rounded-lg px-1.5 py-1 text-left text-[13px] font-bold text-[var(--lvl-text)] transition hover:bg-[var(--lvl-bg)]"
                                >
                                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-[var(--lvl-strong)] text-[11px] font-black text-white">
                                    {modIndex + 1}
                                  </span>
                                  <span className="min-w-0 flex-1 truncate leading-snug">
                                    {mod.title}
                                  </span>
                                  <span className="shrink-0 rounded-full bg-[var(--lvl-bg)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--lvl-text)] ring-1 ring-[var(--lvl-border)]">
                                    {mod.topics.length}
                                  </span>
                                  {modOpen ? (
                                    <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--lvl-strong)]" />
                                  ) : (
                                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-[var(--lvl-strong)]" />
                                  )}
                                </button>

                                {/* Tree rail from Sub-subject down to Topics */}
                                {modOpen && (
                                  <ul className="relative ml-3 mt-1 space-y-0.5 border-l-2 border-[var(--lvl-border)] pl-2">
                                    {mod.topics.map((topic, topicIndex) => {
                                      const topicHref = `/exams/${exam.slug}/${subject.slug}/${mod.slug}/${topic.slug}`;
                                      const isActive = pathname === topicHref;
                                      const storageKey = `${exam.slug}/${subject.slug}/${mod.slug}/${topic.slug}`;
                                      const isCompleted =
                                        hydrated &&
                                        prefs.completedTopics.includes(storageKey);
                                      const topicStyle =
                                        TOPIC_STYLES[
                                          topicIndex % TOPIC_STYLES.length
                                        ];

                                      if (topic.status !== "ready") {
                                        return (
                                          <li
                                            key={topic.slug}
                                            style={topicStyle}
                                            className="relative"
                                          >
                                            <span
                                              aria-hidden="true"
                                              className="pointer-events-none absolute -left-[9px] top-1/2 h-0.5 w-[9px] bg-[var(--lvl-border)]"
                                            />
                                            <span className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] leading-snug text-[var(--lvl-text)]/60">
                                              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--lvl-border)]" />
                                              <span className="min-w-0 flex-1 truncate">
                                                {topic.shortTitle}
                                              </span>
                                              <Lock className="h-3.5 w-3.5 shrink-0 opacity-50" />
                                            </span>
                                          </li>
                                        );
                                      }

                                      return (
                                        <li
                                          key={topic.slug}
                                          style={topicStyle}
                                          className="relative"
                                        >
                                          <span
                                            aria-hidden="true"
                                            className="pointer-events-none absolute -left-[9px] top-1/2 h-0.5 w-[9px] bg-[var(--lvl-border)]"
                                          />
                                          <Link
                                            href={topicHref}
                                            onClick={onNavigate}
                                            className={`flex items-center gap-2 rounded-lg px-2 py-1.5 text-[13px] leading-snug transition ${
                                              isActive
                                                ? "bg-[var(--lvl-bg)] font-bold text-[var(--lvl-text)] ring-1 ring-[var(--lvl-strong)]"
                                                : "font-medium text-[var(--lvl-text)] hover:bg-[var(--lvl-bg)]"
                                            }`}
                                          >
                                            <span
                                              className={`h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--lvl-strong)] ${
                                                isActive ? "scale-125" : ""
                                              }`}
                                            />
                                            <span className="min-w-0 flex-1 truncate">
                                              {topic.shortTitle}
                                            </span>
                                            {isCompleted && (
                                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--color-success)]" />
                                            )}
                                          </Link>
                                        </li>
                                      );
                                    })}
                                  </ul>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function DocsShell({ children }: { children: React.ReactNode }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [desktopCollapsed, setDesktopCollapsed] = useState(false);
  const pathname = usePathname();
  const { prefs, hydrated } = useStudyPreferences();
  const t = UI_TEXT[hydrated ? prefs.lang : "en"];

  // Show documentation sidebar ONLY on topic reading pages (/exams/[exam]/[subject]/[module]/[topic])
  const segments = pathname.split("/").filter(Boolean);
  const isReadingPage = segments[0] === "exams" && segments.length >= 5;

  // Close mobile drawer on route change
  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  // Listen for syllabus toggle from TopicTopBanner (mobile drawer or desktop sidebar)
  useEffect(() => {
    const onToggle = () => {
      if (window.innerWidth >= 1024) {
        setDesktopCollapsed((prev) => !prev);
      } else {
        setDrawerOpen((prev) => !prev);
      }
    };
    window.addEventListener("sfj:toggle-syllabus", onToggle);
    return () => window.removeEventListener("sfj:toggle-syllabus", onToggle);
  }, []);

  // Broadcast desktop sidebar state so TopicTopBanner hides unfold button when open
  useEffect(() => {
    window.dispatchEvent(
      new CustomEvent("sfj:syllabus-state", { detail: { desktopCollapsed } })
    );
  }, [desktopCollapsed]);

  // Escape key closes mobile drawer
  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [drawerOpen]);

  if (!isReadingPage) {
    return <>{children}</>;
  }

  return (
    <div className="relative flex w-full min-h-[calc(100vh-3.75rem)]">
      {/* Desktop Documentation Side Nav */}
      <aside
        aria-label="Syllabus documentation navigation"
        className={`hidden shrink-0 border-r border-[var(--color-border-soft)] bg-[var(--color-surface)]/70 transition-all duration-200 lg:block ${
          desktopCollapsed ? "w-0 overflow-hidden border-r-0" : "w-64 xl:w-72"
        }`}
      >
        <div className="sticky top-15 flex h-[calc(100vh-3.75rem)] flex-col">
          <div className="flex items-center justify-between border-b border-[var(--color-border-soft)] px-4 py-3">
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
              <BookOpen className="h-4 w-4" />
              {t.studySyllabus}
            </span>
            <button
              type="button"
              onClick={() => setDesktopCollapsed(true)}
              title="Collapse sidebar for Focus Mode"
              aria-label="Collapse sidebar for Focus Mode"
              className="rounded-md p-1 text-[var(--color-ink-muted)] transition hover:bg-[var(--color-surface-warm)] hover:text-[var(--color-ink)]"
            >
              <PanelLeftClose className="h-4 w-4" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto px-3.5 py-4">
            <SidebarTree />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="min-w-0 flex-1">{children}</div>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close syllabus menu"
            onClick={() => setDrawerOpen(false)}
            className="animate-sfj-fade fixed inset-0 bg-black/40 backdrop-blur-[1px]"
          />
          <aside
            aria-label="Mobile syllabus navigation"
            className="animate-sfj-drawer fixed inset-y-0 left-0 flex w-80 max-w-[88vw] flex-col border-r border-[var(--color-border-soft)] bg-[var(--color-surface)] shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--color-border-soft)] px-4 py-3">
              <span className="inline-flex items-center gap-1.5 text-[13px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
                <BookOpen className="h-4 w-4" />
                Study Syllabus
              </span>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close syllabus drawer"
                className="rounded-lg p-1 text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-warm)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-3.5 py-4">
              <SidebarTree onNavigate={() => setDrawerOpen(false)} />
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
