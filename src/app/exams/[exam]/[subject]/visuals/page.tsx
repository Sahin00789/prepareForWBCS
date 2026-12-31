import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { EXAMS, getSubject } from "@/data/exams";
import { getVisualKeysForTopic } from "@/data/visualTopics";
import { SITE } from "@/lib/site";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { VisualExplainer, type VisualTopicItem } from "@/components/VisualExplainer";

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
    title: `${found.exam.name} ${found.subject.title} Visual Explainer | Graphics & Diagrams`,
    description: `Understand ${found.subject.title} topics through interactive graphics. Select a chapter and learn step by step with diagrams for ${found.exam.fullName}.`,
    alternates: {
      canonical: `${SITE.url}/exams/${found.exam.slug}/${found.subject.slug}/visuals`,
    },
  };
}

export default async function SubjectVisualsPage({
  params,
}: {
  params: Promise<{ exam: string; subject: string }>;
}) {
  const { exam: examSlug, subject: subjectSlug } = await params;
  const found = getSubject(examSlug, subjectSlug);
  if (!found) notFound();

  const { exam, subject } = found;

  const topics: VisualTopicItem[] = [];
  for (const mod of subject.modules) {
    for (const topic of mod.topics) {
      const visualKeys = getVisualKeysForTopic(topic.slug);
      if (visualKeys.length === 0) continue;
      topics.push({
        slug: topic.slug,
        title: topic.title,
        shortTitle: topic.shortTitle,
        subtitle: topic.subtitle,
        readTimeMinutes: topic.readTimeMinutes,
        moduleTitle: mod.title,
        moduleSlug: mod.slug,
        visualKeys,
        href: `/exams/${exam.slug}/${subject.slug}/${mod.slug}/${topic.slug}`,
      });
    }
  }

  if (topics.length === 0) notFound();

  return (
    <div className="w-full px-3 py-5 sm:px-5 sm:py-8 lg:px-8 lg:py-10 xl:px-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: exam.name, href: `/exams/${exam.slug}` },
          { label: subject.title, href: `/exams/${exam.slug}/${subject.slug}` },
          { label: "Visual Explainer" },
        ]}
      />

      <header className="mb-6 max-w-4xl sm:mb-8">
        <span className="inline-block rounded-full bg-[var(--color-brand-light)] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[var(--color-brand)] sm:text-xs">
          Graphics • Step-by-step
        </span>
        <h1 className="mt-2.5 font-serif text-2xl font-black text-[var(--color-ink)] sm:mt-3 sm:text-3xl lg:text-4xl">
          {subject.title} Visual Explainer
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:mt-3 sm:text-base">
          Select a chapter and understand it through interactive graphics. Click each numbered
          zone to see the explanation, exam tip, and key facts.
        </p>
      </header>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-8 text-sm text-[var(--color-ink-muted)]">
            Loading visual explainer…
          </div>
        }
      >
        <VisualExplainer
          examName={exam.name}
          examSlug={exam.slug}
          subjectTitle={subject.title}
          subjectSlug={subject.slug}
          topics={topics}
        />
      </Suspense>
    </div>
  );
}
