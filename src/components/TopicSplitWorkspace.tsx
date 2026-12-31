"use client";

import { useEffect, useRef, useState } from "react";
import {
  Image as ImageIcon,
  Link2,
  PanelRightClose,
  PanelRightOpen,
  X,
} from "lucide-react";
import { useStudyPreferences } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";

export interface VisualSlide {
  id: string;
  label: string;
  sectionIds: string[];
  caption: string;
  content: React.ReactNode;
}

interface TopicSplitWorkspaceProps {
  topHeaderBar?: React.ReactNode;
  notesContent: React.ReactNode;
  slides?: VisualSlide[];
  hasVisuals: boolean;
}

export function TopicSplitWorkspace({
  topHeaderBar,
  notesContent,
  slides = [],
  hasVisuals,
}: TopicSplitWorkspaceProps) {
  const [desktopVisualsOpen, setDesktopVisualsOpen] = useState(true);
  const [activeSlideId, setActiveSlideId] = useState<string>(
    slides[0]?.id ?? ""
  );
  const [isManualPin, setIsManualPin] = useState(false);
  const [modalSlideId, setModalSlideId] = useState<string | null>(null);

  const notesPaneRef = useRef<HTMLDivElement | null>(null);
  const visibleSectionsRef = useRef<Set<string>>(new Set());
  const { prefs, hydrated } = useStudyPreferences();
  const t = UI_TEXT[hydrated ? prefs.lang : "en"];

  // Listen for per-section visual icon button clicks
  useEffect(() => {
    const onOpenVisual = (e: Event) => {
      const detail = (e as CustomEvent<{ sectionId: string }>).detail;
      if (!detail?.sectionId) return;
      const match = slides.find((s) => s.sectionIds.includes(detail.sectionId));
      if (match) {
        setActiveSlideId(match.id);
        setModalSlideId(match.id);
      }
    };
    window.addEventListener("sfj:open-visual", onOpenVisual);
    return () => window.removeEventListener("sfj:open-visual", onOpenVisual);
  }, [slides]);

  // Escape & body scroll lock for zoom modal
  useEffect(() => {
    if (!modalSlideId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalSlideId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [modalSlideId]);

  // Emit smooth reading scroll completion percentage (0..100) for TopicTopBanner progress bar
  useEffect(() => {
    const el = notesPaneRef.current;
    if (!el) return;

    const emitProgress = () => {
      const paneScrollable = el.scrollHeight - el.clientHeight;
      let pct = 0;
      if (paneScrollable > 16) {
        pct = (el.scrollTop / paneScrollable) * 100;
      } else {
        const docScrollable =
          document.documentElement.scrollHeight - window.innerHeight;
        pct = docScrollable > 16 ? (window.scrollY / docScrollable) * 100 : 0;
      }
      const clamped = Math.min(100, Math.max(0, Math.round(pct * 10) / 10));
      window.dispatchEvent(
        new CustomEvent("sfj:reading-progress", { detail: { progress: clamped } })
      );
    };

    emitProgress();
    el.addEventListener("scroll", emitProgress, { passive: true });
    window.addEventListener("scroll", emitProgress, { passive: true });
    window.addEventListener("resize", emitProgress, { passive: true });
    return () => {
      el.removeEventListener("scroll", emitProgress);
      window.removeEventListener("scroll", emitProgress);
      window.removeEventListener("resize", emitProgress);
    };
  }, []);

  // Sync graphical window ONLY when the related text section leaves the pane
  useEffect(() => {
    if (!hasVisuals || slides.length === 0) return;

    const rootEl = notesPaneRef.current;
    if (!rootEl) return;

    const allIds: string[] = [];
    for (const slide of slides) {
      for (const secId of slide.sectionIds) {
        allIds.push(secId);
      }
    }

    const targets = allIds
      .map((id) => rootEl.querySelector(`#${CSS.escape(id)}`))
      .filter((el): el is Element => Boolean(el));

    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visibleSectionsRef.current.add(id);
          } else {
            visibleSectionsRef.current.delete(id);
          }
        }

        if (isManualPin) return;

        const currentSlide = slides.find((s) => s.id === activeSlideId);
        const stillVisible = currentSlide?.sectionIds.some((id) =>
          visibleSectionsRef.current.has(id)
        );
        if (stillVisible) return;

        const nextSlide = slides.find((s) =>
          s.sectionIds.some((id) => visibleSectionsRef.current.has(id))
        );
        if (nextSlide && nextSlide.id !== activeSlideId) {
          setActiveSlideId(nextSlide.id);
        }
      },
      {
        root: rootEl,
        rootMargin: "-12% 0px -18% 0px",
        threshold: [0.05, 0.25],
      }
    );

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, [hasVisuals, slides, isManualPin, activeSlideId]);

  if (!hasVisuals || slides.length === 0) {
    return (
      <div className="w-full px-3 py-4 sm:px-5 sm:py-7 lg:px-8 xl:px-10">
        {notesContent}
      </div>
    );
  }

  const activeSlide =
    slides.find((s) => s.id === activeSlideId) ?? slides[0];
  const modalSlide = modalSlideId
    ? slides.find((s) => s.id === modalSlideId) ?? null
    : null;

  return (
    <div className="flex w-full flex-col">
      {/* Compact Breadcrumbs + Topic Title directly below Topbar */}
      {topHeaderBar}

      {/* RESPONSIVE WORKSPACE:
          - Mobile (<lg): Full Study Notes + quick "Related Visual" button opening modal
          - Desktop (lg+): Left Notes (~62%) : Right Graphics Window (~38%) */}
      <div className="relative flex w-full flex-col lg:h-[calc(100vh-7.75rem)] lg:flex-row lg:overflow-hidden">
        {!desktopVisualsOpen && (
          <button
            type="button"
            onClick={() => setDesktopVisualsOpen(true)}
            title={t.showVisuals}
            aria-label={t.showVisuals}
            className="hidden items-center gap-1.5 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-2.5 py-1.5 text-xs font-semibold text-[var(--color-ink)] shadow-sm transition hover:border-[var(--color-brand)] lg:fixed lg:right-4 lg:top-32 lg:z-20 lg:inline-flex"
          >
            <PanelRightOpen className="h-4 w-4 text-[var(--color-brand)]" />
            {t.showVisuals}
          </button>
        )}

        {/* STUDY NOTES PANE */}
        <div
          ref={notesPaneRef}
          onWheel={() => {
            if (isManualPin) setIsManualPin(false);
          }}
          className="min-w-0 flex-1 overflow-y-auto px-3 py-3 sm:px-5 sm:py-5 lg:px-7 lg:py-5"
        >
          <div className="mb-3 lg:hidden">
            <button
              type="button"
              onClick={() => setModalSlideId(slides[0].id)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-3 py-1.5 text-[13px] font-bold text-[var(--color-ink)]"
            >
              <ImageIcon className="h-4 w-4 text-[var(--color-brand)]" />
              {t.relatedVisualTab}
            </button>
          </div>
          {notesContent}
        </div>

        {/* DESKTOP RIGHT PANE: Scroll-Synced Graphical Stage ONLY */}
        <aside
          aria-label="Related graphic for current reading section"
          className={`hidden shrink-0 border-l border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/40 px-4 py-3 transition-all duration-200 ${
            desktopVisualsOpen
              ? "lg:flex lg:w-[36%] lg:flex-col lg:justify-between xl:w-[38%] 2xl:w-[40%]"
              : "lg:hidden"
          }`}
        >
          <div className="mb-3 flex items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {slides.map((s) => {
                const active = s.id === activeSlideId;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setActiveSlideId(s.id);
                      setIsManualPin(true);
                    }}
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[12px] font-semibold transition ${
                      active
                        ? "bg-[var(--color-brand)] text-white shadow-xs"
                        : "border border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setDesktopVisualsOpen(false)}
              title={t.hideVisuals}
              aria-label={t.hideVisuals}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
            >
              <PanelRightClose className="h-4 w-4" />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col overflow-y-auto">
            <div
              key={activeSlide?.id}
              className="animate-sfj-swap flex min-h-0 w-full flex-1 flex-col"
            >
              {activeSlide?.content}
            </div>
          </div>

          <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-[var(--color-border-soft)] pt-2 text-[12px] text-[var(--color-ink-muted)]">
            <span className="truncate">{activeSlide?.caption}</span>
            {isManualPin ? (
              <button
                type="button"
                onClick={() => setIsManualPin(false)}
                className="inline-flex shrink-0 items-center gap-1 rounded bg-[var(--color-brand-light)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--color-brand)]"
              >
                <Link2 className="h-3 w-3" />
                {t.resumeSync}
              </button>
            ) : (
              <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-[var(--color-brand)]">
                <Link2 className="h-3 w-3" />
                {t.syncedLabel}
              </span>
            )}
          </div>
        </aside>
      </div>

      {/* Full-screen Zoom Modal (mobile) */}
      {modalSlide && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center p-2 sm:items-center sm:p-4 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`${modalSlide.label} window`}
        >
          <button
            type="button"
            aria-label="Close graphic"
            onClick={() => setModalSlideId(null)}
            className="animate-sfj-fade fixed inset-0 bg-black/55 backdrop-blur-[2px]"
          />
          <div className="animate-sfj-modal relative z-10 flex max-h-[85dvh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] shadow-2xl">
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[var(--color-border-soft)] bg-[var(--color-surface)] px-4 py-3">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
                  {t.relatedVisualTab}
                </p>
                <h3 className="truncate font-serif text-[15px] font-black text-[var(--color-ink)]">
                  {modalSlide.label}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalSlideId(null)}
                aria-label="Close graphic"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] text-[var(--color-ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-3.5 sm:p-4">
              {modalSlide.content}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
