"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronRight,
  Image as ImageIcon,
  Search,
  Sparkles,
} from "lucide-react";
import { EDITORIAL_VISUALS } from "@/data/editorialVisuals";
import type { VisualKey } from "@/data/visualTopics";
import { InteractiveEditorialStage } from "@/components/InteractiveEditorialStage";
import { useStudyPreferences } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";

export interface VisualTopicItem {
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  readTimeMinutes: number;
  moduleTitle: string;
  moduleSlug: string;
  visualKeys: VisualKey[];
  href: string;
}

interface VisualExplainerProps {
  examName: string;
  examSlug: string;
  subjectTitle: string;
  subjectSlug: string;
  topics: VisualTopicItem[];
}

const MODULE_COLORS = [
  {
    dot: "var(--tree-mod-0-strong)",
    bg: "var(--tree-mod-0-bg)",
    border: "var(--tree-mod-0-border)",
    text: "var(--tree-mod-0-text)",
  },
  {
    dot: "var(--tree-mod-1-strong)",
    bg: "var(--tree-mod-1-bg)",
    border: "var(--tree-mod-1-border)",
    text: "var(--tree-mod-1-text)",
  },
  {
    dot: "var(--tree-mod-2-strong)",
    bg: "var(--tree-mod-2-bg)",
    border: "var(--tree-mod-2-border)",
    text: "var(--tree-mod-2-text)",
  },
];

export function VisualExplainer({
  examName,
  subjectTitle,
  topics,
}: VisualExplainerProps) {
  const { prefs, hydrated } = useStudyPreferences();
  const t = UI_TEXT[hydrated ? prefs.lang : "en"];
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const requested = searchParams.get("topic");
  const initial = topics.find((topic) => topic.slug === requested) ?? topics[0];
  const [selectedSlug, setSelectedSlug] = useState(initial?.slug ?? "");
  const [query, setQuery] = useState("");
  const [activeGraphicIndex, setActiveGraphicIndex] = useState(0);
  const [activeHotspotIndex, setActiveHotspotIndex] = useState(0);

  const selected = topics.find((topic) => topic.slug === selectedSlug) ?? topics[0];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return topics;
    return topics.filter(
      (topic) =>
        topic.title.toLowerCase().includes(q) ||
        topic.shortTitle.toLowerCase().includes(q) ||
        topic.subtitle.toLowerCase().includes(q) ||
        topic.moduleTitle.toLowerCase().includes(q)
    );
  }, [topics, query]);

  const modules = useMemo(() => {
    const order: string[] = [];
    const map = new Map<string, { title: string; slug: string; items: VisualTopicItem[] }>();
    for (const topic of filtered) {
      if (!map.has(topic.moduleSlug)) {
        order.push(topic.moduleSlug);
        map.set(topic.moduleSlug, { title: topic.moduleTitle, slug: topic.moduleSlug, items: [] });
      }
      map.get(topic.moduleSlug)!.items.push(topic);
    }
    return order.map((slug) => map.get(slug)!);
  }, [filtered]);

  const moduleIndex = useMemo(() => {
    const seen = new Map<string, number>();
    let i = 0;
    for (const topic of topics) {
      if (!seen.has(topic.moduleSlug)) seen.set(topic.moduleSlug, i++);
    }
    return seen;
  }, [topics]);

  const visualKeys = selected?.visualKeys ?? [];
  const safeGraphicIndex = Math.min(activeGraphicIndex, Math.max(visualKeys.length - 1, 0));
  const activeKey = visualKeys[safeGraphicIndex];
  const activeVisual = activeKey ? EDITORIAL_VISUALS[activeKey] : null;

  const selectTopic = (slug: string) => {
    setSelectedSlug(slug);
    setActiveGraphicIndex(0);
    setActiveHotspotIndex(0);
    const params = new URLSearchParams(searchParams.toString());
    params.set("topic", slug);
    router.replace(`${pathname}?${params.toString()}`, { scroll: false });
  };

  const selectGraphic = (index: number) => {
    setActiveGraphicIndex(index);
    setActiveHotspotIndex(0);
  };

  if (!selected || !activeVisual) {
    return null;
  }

  return (
    <div className="grid gap-5 xl:grid-cols-[340px_minmax(0,1fr)] xl:gap-6">
      {/* CONTENT SELECTION PANEL */}
      <aside className="rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-xs xl:sticky xl:top-24 xl:max-h-[calc(100vh-7rem)] xl:overflow-y-auto">
        <div className="mb-4">
          <p className="text-[12px] font-black uppercase tracking-wider text-[var(--color-brand)]">
            {t.selectContent}
          </p>
          <h2 className="mt-1 text-[15px] font-bold text-[var(--color-ink)]">
            {examName} {subjectTitle}
          </h2>
        </div>

        <label className="relative mb-4 block">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchTopics}
            className="w-full rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] py-2.5 pl-9 pr-3 text-[13px] text-[var(--color-ink)] outline-none transition focus:border-[var(--color-brand)]"
          />
        </label>

        <div className="space-y-4">
          {modules.map((mod) => {
            const color = MODULE_COLORS[(moduleIndex.get(mod.slug) ?? 0) % MODULE_COLORS.length];
            return (
              <div key={mod.slug}>
                <div className="mb-2 flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: color.dot }}
                    aria-hidden="true"
                  />
                  <p className="text-[12px] font-bold uppercase tracking-wide" style={{ color: color.text }}>
                    {mod.title}
                  </p>
                </div>
                <div className="space-y-2">
                  {mod.items.map((topic) => {
                    const active = topic.slug === selected.slug;
                    const previewKey = topic.visualKeys[0];
                    const preview = previewKey ? EDITORIAL_VISUALS[previewKey] : null;
                    return (
                      <button
                        key={topic.slug}
                        type="button"
                        onClick={() => selectTopic(topic.slug)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-2.5 text-left transition ${
                          active
                            ? "shadow-xs"
                            : "border-[var(--color-border-soft)] bg-[var(--color-paper)] hover:border-[var(--color-brand)]/40"
                        }`}
                        style={
                          active
                            ? {
                                backgroundColor: color.bg,
                                borderColor: color.border,
                              }
                            : undefined
                        }
                      >
                        <div className="relative mt-0.5 h-12 w-16 shrink-0 overflow-hidden rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]">
                          {preview ? (
                            <img
                              src={preview.imageSrc}
                              alt=""
                              className="h-full w-full object-cover"
                              loading="lazy"
                            />
                          ) : (
                            <div className="flex h-full w-full items-center justify-center">
                              <ImageIcon className="h-4 w-4 text-[var(--color-ink-muted)]" />
                            </div>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p
                            className="text-[13px] font-bold leading-snug"
                            style={{ color: active ? color.text : "var(--color-ink)" }}
                          >
                            {topic.shortTitle}
                          </p>
                          <p className="mt-0.5 text-[11.5px] leading-snug text-[var(--color-ink-muted)]">
                            {topic.visualKeys.length} {t.graphicCount}
                          </p>
                        </div>
                        <ChevronRight
                          className="mt-1 h-4 w-4 shrink-0"
                          style={{ color: active ? color.dot : "var(--color-ink-muted)" }}
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
          {filtered.length === 0 && (
            <p className="rounded-xl border border-dashed border-[var(--color-border-soft)] px-3 py-6 text-center text-[13px] text-[var(--color-ink-muted)]">
              No topics found.
            </p>
          )}
        </div>
      </aside>

      {/* GRAPHICAL EXPLANATION WINDOW */}
      <section className="min-w-0 rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-4 shadow-xs sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--color-border-soft)] pb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-brand-light)] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-[var(--color-brand)]">
                <Sparkles className="h-3.5 w-3.5" />
                {t.visualExplainerNav}
              </span>
              <span className="rounded-full bg-[var(--color-surface-warm)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-ink-muted)]">
                {selected.moduleTitle}
              </span>
            </div>
            <h2 className="mt-3 font-serif text-xl font-black text-[var(--color-ink)] sm:text-2xl">
              {selected.title}
            </h2>
            <p className="mt-1.5 max-w-3xl text-[13.5px] leading-relaxed text-[var(--color-ink-muted)]">
              {selected.subtitle}
            </p>
            <div className="mt-3 flex flex-wrap gap-2 text-[12px] font-semibold">
              <span className="rounded-full border border-[var(--tree-mod-0-border)] bg-[var(--tree-mod-0-bg)] px-2.5 py-1 text-[var(--tree-mod-0-text)]">
                {visualKeys.length} {t.graphicsAvailable}
              </span>
              <span className="rounded-full border border-[var(--tree-mod-2-border)] bg-[var(--tree-mod-2-bg)] px-2.5 py-1 text-[var(--tree-mod-2-text)]">
                {activeVisual.hotspots.length} {hydrated && prefs.lang === "bn" ? "ধাপ" : "steps"}
              </span>
            </div>
          </div>

          <Link
            href={selected.href}
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-brand)] bg-[var(--color-brand)] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition hover:opacity-95"
          >
            <BookOpen className="h-4 w-4" />
            {t.openFullNotes}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Graphic selector (when a topic has multiple graphics) */}
        {visualKeys.length > 1 && (
          <div className="mt-4 flex flex-wrap gap-2">
            {visualKeys.map((key, index) => {
              const visual = EDITORIAL_VISUALS[key];
              const active = index === safeGraphicIndex;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => selectGraphic(index)}
                  className={`rounded-full px-3 py-1.5 text-[12px] font-bold transition ${
                    active
                      ? "bg-[var(--color-brand)] text-white shadow-xs"
                      : "border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] text-[var(--color-ink-muted)] hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {index + 1}. {visual.title}
                </button>
              );
            })}
          </div>
        )}

        {/* GRAPHIC + STEP EXPLANATION */}
        <div className="mt-4 grid gap-4 2xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div className="min-w-0 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-3 sm:p-4">
            <div className="mb-2 flex items-center justify-between gap-2">
              <p className="text-[13px] font-bold text-[var(--color-ink)]">
                {activeVisual.title}
              </p>
              <span className="text-[11.5px] font-medium text-[var(--color-ink-muted)]">
                {t.clickZoneHint}
              </span>
            </div>
            <div className="min-h-[340px] sm:min-h-[420px] lg:min-h-[500px]">
              <InteractiveEditorialStage
                key={activeKey}
                title={activeVisual.title}
                imageSrc={activeVisual.imageSrc}
                imageAlt={activeVisual.imageAlt}
                hotspots={activeVisual.hotspots}
                activeIndex={activeHotspotIndex}
                onSelectIndex={setActiveHotspotIndex}
              />
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/40 p-3 sm:p-4">
            <div className="mb-3 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
                <ImageIcon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-[14px] font-bold text-[var(--color-ink)]">{t.stepByStep}</p>
                <p className="text-[12px] text-[var(--color-ink-muted)]">{t.clickZoneHint}</p>
              </div>
            </div>

            <ol className="space-y-2.5">
              {activeVisual.hotspots.map((spot, index) => {
                const active = index === activeHotspotIndex;
                return (
                  <li
                    key={`${activeKey}-${spot.id}`}
                    className="animate-sfj-card-rise"
                    style={{ animationDelay: `${index * 70}ms` }}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveHotspotIndex(index)}
                      className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition ${
                        active
                          ? "border-[var(--color-brand)] bg-[var(--color-brand-light)]/60 shadow-xs"
                          : "border-[var(--color-border-soft)] bg-[var(--color-surface)] hover:border-[var(--color-brand)]/40"
                      }`}
                    >
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[12px] font-black ${
                          active
                            ? "bg-[var(--color-brand)] text-white"
                            : "bg-[var(--color-surface-warm)] text-[var(--color-ink-muted)]"
                        }`}
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-[13.5px] font-bold text-[var(--color-ink)]">
                            {spot.label}
                          </p>
                          {spot.badge && (
                            <span className="rounded-md bg-[var(--color-surface)] px-1.5 py-0.5 text-[11px] font-semibold text-[var(--color-brand)] ring-1 ring-[var(--color-border-soft)]">
                              {spot.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[var(--color-ink-muted)]">
                          {spot.description}
                        </p>
                        {spot.examTip && (
                          <p className="mt-2 rounded-lg bg-[var(--tree-mod-1-bg)] px-2.5 py-1.5 text-[12px] font-medium leading-relaxed text-[var(--tree-mod-1-text)]">
                            <span className="font-bold">Exam tip: </span>
                            {spot.examTip}
                          </p>
                        )}
                      </div>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>
    </div>
  );
}
