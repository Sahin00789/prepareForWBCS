import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Image as ImageIcon, Lock, Sparkles } from "lucide-react";
import { EXAMS, getSubject } from "@/data/exams";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AdSlotCard } from "@/components/AdSlotCard";
import { SITE } from "@/lib/site";

export function generateStaticParams() {
  const params: Array<{ exam: string; subject: string }> = [];
  for (const exam of EXAMS) {
    if (exam.status !== "ready") continue;
    for (const subject of exam.subjects) {
      if (subject.status !== "ready") continue;
      params.push({ exam: exam.slug, subject: subject.slug });
    }
  }
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ exam: string; subject: string }>;
}): Promise<Metadata> {
  const { exam: examSlug, subject: subjectSlug } = await params;
  const found = getSubject(examSlug, subjectSlug);
  if (!found) return {};

  return {
    title: `${found.exam.name} ${found.subject.title} Syllabus, Notes & PYQs`,
    description: `Chapter-wise ${found.subject.title} notes for ${found.exam.fullName}, starting with Ancient History — Indus Valley Civilization.`,
    alternates: {
      canonical: `${SITE.url}/exams/${found.exam.slug}/${found.subject.slug}`,
    },
  };
}

export default async function SubjectPage({
  params,
}: {
  params: Promise<{ exam: string; subject: string }>;
}) {
  const { exam: examSlug, subject: subjectSlug } = await params;
  const found = getSubject(examSlug, subjectSlug);
  if (!found) notFound();

  const { exam, subject } = found;

  return (
    <div className="w-full px-3 py-5 sm:px-5 sm:py-8 lg:px-8 lg:py-10 xl:px-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: exam.name, href: `/exams/${exam.slug}` },
          { label: subject.title },
        ]}
      />

      <header className="mb-6 max-w-5xl sm:mb-8">
        <span className="inline-block rounded-full bg-[var(--color-brand-light)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--color-brand)] sm:text-xs">
          Step 3 of 3 • Select Topic
        </span>
        <div className="mt-2.5 flex flex-col gap-3 sm:mt-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="font-serif text-2xl font-black text-[var(--color-ink)] sm:text-3xl lg:text-4xl">
              {exam.name} {subject.title}
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--color-ink-muted)] sm:mt-3 sm:text-base">
              {subject.description}
            </p>
          </div>
          <Link
            href={`/exams/${exam.slug}/${subject.slug}/visuals`}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-[var(--color-brand)]/35 bg-[var(--color-brand-light)] px-4 py-2.5 text-[13px] font-bold text-[var(--color-brand)] shadow-xs transition hover:border-[var(--color-brand)] hover:bg-[var(--color-surface)]"
          >
            <ImageIcon className="h-4 w-4" />
            Visual Explainer
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </header>

      <div className="space-y-7 sm:space-y-10">
        {subject.modules.map((mod) => (
          <section key={mod.slug}>
            <div className="mb-3.5 border-b border-[var(--color-border-soft)] pb-2.5 sm:mb-4 sm:pb-3">
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
                {mod.title}
              </h2>
              <p className="mt-0.5 text-xs text-[var(--color-ink-muted)] sm:mt-1 sm:text-sm">
                {mod.description}
              </p>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
              {mod.topics.map((topic, index) => {
                const isReady = topic.status === "ready";
                const href = `/exams/${exam.slug}/${subject.slug}/${mod.slug}/${topic.slug}`;

                const card = (
                  <div
                    className={`flex h-full flex-col rounded-xl border p-4 transition sm:rounded-2xl sm:p-5 ${
                      isReady
                        ? "border-[var(--color-brand)]/40 bg-[var(--color-surface)] shadow-xs hover:-translate-y-0.5 hover:border-[var(--color-brand)] hover:shadow-md"
                        : "border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 opacity-80"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--color-brand)]">
                        {isReady ? (
                          <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                        ) : (
                          <Lock className="h-3.5 w-3.5 text-[var(--color-ink-muted)]" />
                        )}
                        Topic {index + 1}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                          isReady
                            ? "bg-[var(--color-success-light)] text-[var(--color-success)]"
                            : "bg-[var(--color-border-soft)] text-[var(--color-ink-muted)]"
                        }`}
                      >
                        {isReady ? "Ready to Study" : "Coming Soon"}
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold text-[var(--color-ink)]">
                      {topic.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                      {topic.subtitle}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border-soft)] pt-3 text-xs">
                      <div className="flex items-center gap-3 text-[var(--color-ink-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          {topic.readTimeMinutes} min
                        </span>
                        <span className="font-medium text-[var(--color-accent)]">
                          Weightage: {topic.weightage}
                        </span>
                      </div>
                      {isReady && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-brand)]">
                          Read &amp; PYQs <ArrowRight className="h-3.5 w-3.5" />
                        </span>
                      )}
                    </div>
                  </div>
                );

                return isReady ? (
                  <Link key={topic.slug} href={href} className="block h-full">
                    {card}
                  </Link>
                ) : (
                  <div key={topic.slug} className="h-full">
                    {card}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-8 sm:mt-10">
        <AdSlotCard compact slotName="Minimal Sponsor Slot — History Notes" />
      </div>
    </div>
  );
}
