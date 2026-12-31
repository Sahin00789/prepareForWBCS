import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  FlaskConical,
  Globe,
  Landmark,
  Scale,
  TrendingUp,
} from "lucide-react";
import { EXAMS, getExam } from "@/data/exams";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AdSlotCard } from "@/components/AdSlotCard";
import { SITE } from "@/lib/site";

const ICON_MAP = {
  landmark: Landmark,
  globe: Globe,
  scale: Scale,
  "trending-up": TrendingUp,
  flask: FlaskConical,
  book: BookOpen,
};

export function generateStaticParams() {
  return EXAMS.filter((e) => e.status === "ready").map((exam) => ({
    exam: exam.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ exam: string }>;
}): Promise<Metadata> {
  const { exam: examSlug } = await params;
  const exam = getExam(examSlug);
  if (!exam) return {};

  return {
    title: `${exam.name} Study Notes, Syllabus & PYQs`,
    description: `${exam.fullName} — select a subject to read structured chapter notes and Previous Year Questions.`,
    alternates: { canonical: `${SITE.url}/exams/${exam.slug}` },
  };
}

export default async function ExamPage({
  params,
}: {
  params: Promise<{ exam: string }>;
}) {
  const { exam: examSlug } = await params;
  const exam = getExam(examSlug);
  if (!exam) notFound();

  return (
    <div className="w-full px-3 py-5 sm:px-5 sm:py-8 lg:px-8 lg:py-10 xl:px-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: exam.name },
        ]}
      />

      <header className="mb-6 max-w-4xl sm:mb-8">
        <span className="inline-block rounded-full bg-[var(--color-brand-light)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--color-brand)] sm:text-xs">
          Step 2 of 3 • Select Subject
        </span>
        <h1 className="mt-2.5 font-serif text-2xl font-black text-[var(--color-ink)] sm:mt-3 sm:text-3xl lg:text-4xl">
          {exam.fullName}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:mt-3 sm:text-base">
          {exam.description}
        </p>
        <p className="mt-2 text-xs font-medium text-[var(--color-ink-muted)]">
          Conducted by: <strong className="text-[var(--color-ink)]">{exam.conductingBody}</strong> &bull; Stages: {exam.stages}
        </p>
      </header>

      <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        {exam.subjects.map((subject) => {
          const Icon = ICON_MAP[subject.icon];
          const isReady = subject.status === "ready";
          const readyCount = subject.modules.reduce(
            (sum, m) => sum + m.topics.filter((t) => t.status === "ready").length,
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
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${
                    isReady
                      ? "bg-[var(--color-brand)] text-white"
                      : "bg-[var(--color-border-soft)] text-[var(--color-ink-muted)]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                    isReady
                      ? "bg-[var(--color-success-light)] text-[var(--color-success)]"
                      : "bg-[var(--color-border-soft)] text-[var(--color-ink-muted)]"
                  }`}
                >
                  {isReady ? `${readyCount} Topic Ready` : "Coming Soon"}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-[var(--color-ink)]">
                {subject.title}
              </h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                {subject.description}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--color-border-soft)] pt-4 text-xs font-semibold">
                <span className="text-[var(--color-ink-muted)]">
                  {subject.modules.length > 0
                    ? `${subject.modules.length} Sections`
                    : "Syllabus planned"}
                </span>
                {isReady && (
                  <span className="inline-flex items-center gap-1 text-[var(--color-brand)]">
                    Open Subject <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                )}
              </div>
            </div>
          );

          return isReady ? (
            <Link
              key={subject.slug}
              href={`/exams/${exam.slug}/${subject.slug}`}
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

      <div className="mt-6 sm:mt-8">
        <AdSlotCard compact slotName="WBCS Prep Book & Study Card Slot" />
      </div>
    </div>
  );
}
