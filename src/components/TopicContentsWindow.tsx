"use client";

import type { CSSProperties } from "react";
import { ArrowUpRight, Clock, ListTree, Target } from "lucide-react";
import type { Topic } from "@/types/content";
import { useStudyPreferences } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";

// Cool, non-red node colours shared with the syllabus tree
const NODE_COLORS = [
  "tree-mod-0",
  "tree-mod-1",
  "tree-mod-2",
  "tree-topic-0",
] as const;

function nodeStyle(index: number): CSSProperties {
  const prefix = NODE_COLORS[index % NODE_COLORS.length];
  return {
    "--lvl-bg": `var(--${prefix}-bg)`,
    "--lvl-border": `var(--${prefix}-border)`,
    "--lvl-strong": `var(--${prefix}-strong)`,
    "--lvl-text": `var(--${prefix}-text)`,
  } as CSSProperties;
}

interface TopicContentsWindowProps {
  topic: Topic;
  topicBn?: Partial<Topic>;
}

export function TopicContentsWindow({ topic, topicBn }: TopicContentsWindowProps) {
  const { prefs, hydrated } = useStudyPreferences();
  const lang = hydrated ? prefs.lang : "en";
  const t = UI_TEXT[lang];
  const displayTopic: Topic =
    lang === "bn" && topicBn ? { ...topic, ...topicBn } : topic;

  return (
    <div className="flex h-full min-h-0 flex-col gap-3 overflow-y-auto pr-0.5">
      {/* Graphical Contents Header */}
      <div className="rounded-xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/70 p-3.5">
        <div className="flex items-center gap-2 text-[12px] font-black uppercase tracking-wider text-[var(--color-brand)]">
          <ListTree className="h-4 w-4" />
          {t.contentsHeading}
        </div>
        <h3 className="mt-1.5 text-[15px] font-black leading-snug text-[var(--color-ink)]">
          {displayTopic.shortTitle}
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-1.5 text-[11px] font-bold">
          <span className="rounded-full bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-ink)] ring-1 ring-[var(--color-border-soft)]">
            {displayTopic.sections.length} {t.sectionsLabel}
          </span>
          <span className="rounded-full bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-ink)] ring-1 ring-[var(--color-border-soft)]">
            {displayTopic.pyqs.length} {t.pyqsLabel}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-ink)] ring-1 ring-[var(--color-border-soft)]">
            <Clock className="h-3 w-3" />
            {displayTopic.readTimeMinutes} min
          </span>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-brand)] ring-1 ring-[var(--color-border-soft)]">
            <Target className="h-3 w-3" />
            {displayTopic.weightage}
          </span>
        </div>
      </div>

      {/* Numbered Chapter Roadmap (graphical tree of contents) */}
      <div className="relative pl-1">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-4 left-[19px] top-4 w-0.5 rounded-full bg-[var(--color-border-soft)]"
        />
        <ol className="space-y-2.5">
          {displayTopic.sections.map((section, index) => (
            <li
              key={section.id}
              style={nodeStyle(index)}
              className="relative flex items-start gap-3"
            >
              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--lvl-strong)] text-[13px] font-black text-white shadow-xs">
                {index + 1}
              </span>
              <a
                href={`#${section.id}`}
                className="group flex min-w-0 flex-1 items-start justify-between gap-2 rounded-xl border border-[var(--lvl-border)] bg-[var(--lvl-bg)] px-3 py-2.5 transition hover:border-[var(--lvl-strong)] hover:shadow-xs"
              >
                <div className="min-w-0">
                  <p className="text-[13.5px] font-bold leading-snug text-[var(--lvl-text)]">
                    {section.heading}
                  </p>
                  {section.summary && (
                    <p className="mt-1 text-[12px] leading-relaxed text-[var(--color-ink-muted)]">
                      {section.summary}
                    </p>
                  )}
                </div>
                <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lvl-text)] opacity-60 transition group-hover:opacity-100" />
              </a>
            </li>
          ))}
        </ol>
      </div>

      {/* Quick Facts at a Glance */}
      {displayTopic.quickFacts.length > 0 && (
        <section className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5">
          <p className="text-[11px] font-black uppercase tracking-wider text-[var(--color-ink-muted)]">
            {t.contentsSub}
          </p>
          <dl className="mt-2.5 space-y-2.5">
            {displayTopic.quickFacts.slice(0, 4).map((fact) => (
              <div
                key={fact.label}
                className="border-l-2 border-[var(--tree-topic-0-strong)] pl-2.5"
              >
                <dt className="text-[11px] font-bold uppercase tracking-wide text-[var(--color-ink-muted)]">
                  {fact.label}
                </dt>
                <dd className="mt-0.5 text-[12.5px] font-semibold leading-snug text-[var(--color-ink)]">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}
    </div>
  );
}
