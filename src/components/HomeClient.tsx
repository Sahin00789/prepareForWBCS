"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  FlaskConical,
  Globe,
  Landmark,
  Layers,
  Scale,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { getAllReadyTopics, getExam } from "@/data/exams";
import { useStudyPreferences } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";
import { ResumeBanner } from "@/components/ResumeBanner";

const ICON_MAP = {
  landmark: Landmark,
  globe: Globe,
  scale: Scale,
  "trending-up": TrendingUp,
  flask: FlaskConical,
  book: BookOpen,
};

export function HomeClient() {
  const { prefs, hydrated } = useStudyPreferences();
  const lang = hydrated ? prefs.lang : "en";
  const t = UI_TEXT[lang];

  const wbcs = getExam("wbcs");
  const readyTopics = getAllReadyTopics();
  const totalPyqs = readyTopics.reduce((sum, item) => sum + item.topic.pyqs.length, 0);

  return (
    <>
      {/* Clean Two-Column Hero Section */}
      <section className="relative overflow-hidden border-b border-[var(--color-border-soft)] bg-gradient-to-b from-[var(--color-brand-light)]/60 via-[var(--color-paper)] to-[var(--color-paper)]">
        <div className="w-full px-3 py-7 sm:px-5 sm:py-10 lg:px-8 lg:py-12 xl:px-10">
          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="flex flex-col justify-center lg:col-span-7">
              <span className="inline-flex w-fit max-w-full self-start items-center gap-1.5 rounded-full border border-[var(--color-brand)]/20 bg-[var(--color-surface)] px-3 py-1 text-[11px] font-semibold text-[var(--color-brand)] shadow-xs sm:text-xs">
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
                <span>{t.heroBadge}</span>
              </span>

              <h1 className="mt-3 font-serif text-2xl font-black leading-tight tracking-tight text-[var(--color-ink)] sm:mt-4 sm:text-4xl lg:text-5xl">
                {t.heroTitle}
              </h1>

              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:mt-3 sm:text-base lg:text-lg">
                {t.heroDesc}
              </p>

              {/* Compact Live Metrics */}
              <div className="mt-5 flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--color-ink-muted)] sm:mt-6 sm:gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-ink)]">
                  <Layers className="h-3.5 w-3.5 text-[var(--color-brand)]" />
                  {readyTopics.length} Chapters Live
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-ink)]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[var(--color-success)]" />
                  {totalPyqs} Practice PYQs
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-2.5 py-1 text-[var(--color-ink)]">
                  EN / বাংলা
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="mx-auto w-full max-w-xl overflow-hidden rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-2 shadow-sm lg:max-w-none">
                <img
                  src="/images/wbcs-hero.jpg"
                  alt="WBCS aspirant reading across History, Geography, Polity, and Economy"
                  className="aspect-[16/9] w-full rounded-xl object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Where You Left Last (Local Storage Resume Strip) */}
      <div className="pt-5">
        <ResumeBanner />
      </div>

      {/* Direct WBCS Subjects Grid */}
      {wbcs && (
        <section className="w-full px-3 py-5 pb-10 sm:px-5 sm:py-7 lg:px-8 xl:px-10">
          <div className="mb-4 flex flex-col justify-between gap-1 sm:mb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-brand)] sm:text-xs">
                {t.wbcsSubjectsLabel}
              </p>
              <h2 className="mt-0.5 font-serif text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
                {t.wbcsSubjectsTitle}
              </h2>
            </div>
            <p className="text-xs text-[var(--color-ink-muted)] sm:text-sm">
              {wbcs.conductingBody} &bull; {wbcs.stages}
            </p>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {wbcs.subjects.map((subject) => {
              const Icon = ICON_MAP[subject.icon];
              const isReady = subject.status === "ready";
              const readyCount = subject.modules.reduce(
                (sum, m) =>
                  sum + m.topics.filter((topic) => topic.status === "ready").length,
                0
              );

              const card = (
                <div
                  className={`flex h-full flex-col rounded-xl border p-4 transition sm:rounded-2xl sm:p-5 ${
                    isReady
                      ? "border-[var(--color-brand)]/35 bg-[var(--color-surface)] shadow-xs hover:-translate-y-0.5 hover:border-[var(--color-brand)] hover:shadow-md"
                      : "border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 opacity-85"
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                        isReady
                          ? "bg-[var(--color-brand)] text-white"
                          : "bg-[var(--color-border-soft)] text-[var(--color-ink-muted)]"
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                        isReady
                          ? "bg-[var(--color-success-light)] text-[var(--color-success)]"
                          : "bg-[var(--color-border-soft)] text-[var(--color-ink-muted)]"
                      }`}
                    >
                      {isReady ? `${readyCount} Topics Ready` : "Coming Soon"}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold text-[var(--color-ink)]">
                    {subject.title}
                  </h3>
                  <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                    {subject.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border-soft)] pt-3 text-xs font-semibold">
                    <span className="text-[var(--color-ink-muted)]">
                      {subject.modules.length > 0
                        ? `${subject.modules.length} Sections`
                        : "Syllabus planned"}
                    </span>
                    {isReady && (
                      <span className="inline-flex items-center gap-1 text-[var(--color-brand)]">
                        {t.explore} <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    )}
                  </div>
                </div>
              );

              return isReady ? (
                <Link
                  key={subject.slug}
                  href={`/exams/${wbcs.slug}/${subject.slug}`}
                  className="block h-full"
                >
                  {card}
                </Link>
              ) : (
                <div key={subject.slug} className="h-full">
                  {card}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </>
  );
}
