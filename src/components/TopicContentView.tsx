"use client";

import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock,
  Image as ImageIcon,
  Lightbulb,
  ListChecks,
  Sparkles,
  Target,
} from "lucide-react";
import { Topic } from "@/types/content";
import { useStudyPreferences } from "@/lib/storage";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TopicActionBar } from "@/components/TopicActionBar";
import { AdSlotCard } from "@/components/AdSlotCard";
import { PYQModalTrigger } from "@/components/PYQModal";

interface NavTopicLink {
  title: string;
  href: string;
  ready: boolean;
}

interface TopicContentViewProps {
  examName: string;
  examSlug: string;
  subjectTitle: string;
  subjectSlug: string;
  moduleTitle: string;
  path: string;
  storageKey: string;
  topicEn: Topic;
  topicBn?: Partial<Topic>;
  prevTopic?: NavTopicLink | null;
  nextTopic?: NavTopicLink | null;
}

export function TopicContentView({
  examName,
  examSlug,
  subjectTitle,
  subjectSlug,
  moduleTitle,
  path,
  storageKey,
  topicEn,
  topicBn,
  prevTopic,
  nextTopic,
}: TopicContentViewProps) {
  const { prefs, hydrated } = useStudyPreferences();
  const isBn = hydrated && prefs.lang === "bn" && Boolean(topicBn);

  const topic: Topic = isBn ? { ...topicEn, ...topicBn } : topicEn;

  const labels = isBn
    ? {
        home: "হোম",
        weightage: "গুরুত্ব",
        minRead: "মিনিট পাঠ",
        overview: "সহজ ভাষায় — সারসংক্ষেপ",
        timelineHeading: "হরপ্পা সংস্কৃতির কালরেখা",
        sitesHeading: "এক নজরে প্রধান হরপ্পা কেন্দ্রসমূহ",
        sitesHint: "ছোট স্ক্রিনে সব কলাম দেখতে ডানে-বামে স্ক্রোল করুন।",
        colSite: "কেন্দ্র",
        colRiver: "নদী",
        colLocation: "অবস্থান",
        colExcavator: "খননকারী",
        colFinds: "প্রধান নিদর্শন",
        memoryHeading: "সহজ মনে রাখার কৌশল",
        revisionHeading: "শেষ মুহূর্তের রিভিশন পয়েন্ট",
        faqHeading: "সচরাচর জিজ্ঞাসিত প্রশ্ন",
        backTo: "ফিরে যান:",
        nextPlanned: "পরবর্তী অধ্যায়: বৈদিক যুগ",
        tocSites: "প্রধান কেন্দ্রের তালিকা",
        tocMemory: "মনে রাখার কৌশল",
        tocRevision: "দ্রুত রিভিশন",
        tocFaq: "প্রশ্নোত্তর",
        tocTimeline: "কালরেখা",
      }
    : {
        home: "Home",
        weightage: "Weightage",
        minRead: "min read",
        overview: "In Simple Words — Overview",
        timelineHeading: "Timeline of the Harappan Culture",
        sitesHeading: "Major Harappan Sites at a Glance",
        sitesHint: "Scroll horizontally on narrow screens to view all columns.",
        colSite: "Site",
        colRiver: "River",
        colLocation: "Location",
        colExcavator: "Excavator",
        colFinds: "Major Finds",
        memoryHeading: "Easy Memory Tricks",
        revisionHeading: "Last-Minute Revision Points",
        faqHeading: "Frequently Asked Questions",
        backTo: "Back to",
        nextPlanned: "Next topic planned: The Vedic Age",
        tocSites: "Major Sites Table",
        tocMemory: "Memory Tricks",
        tocRevision: "Quick Revision",
        tocFaq: "Exam FAQs",
        tocTimeline: "Timeline Overview",
      };

  const tocItems = [
    ...(topic.timeline?.length
      ? [{ id: "timeline", label: labels.tocTimeline }]
      : []),
    ...topic.sections.map((s) => ({ id: s.id, label: s.heading })),
    ...(topic.sitesTable?.length
      ? [{ id: "sites-table", label: labels.tocSites }]
      : []),
    ...(topic.memoryTricks?.length
      ? [{ id: "memory-tricks", label: labels.tocMemory }]
      : []),
    ...(topic.revisionChecklist?.length
      ? [{ id: "quick-revision", label: labels.tocRevision }]
      : []),
    ...(topic.faqs.length ? [{ id: "faqs", label: labels.tocFaq }] : []),
  ];

  return (
    <div className="space-y-4 sm:space-y-5">
      {/* Compact Subtitle + Book Source + Quick Facts Ribbon */}
      <div className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-[var(--color-ink-muted)]">
          <p className="max-w-3xl leading-snug">{topic.subtitle}</p>
          <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium xl:hidden">
            <BookOpen className="h-3.5 w-3.5 text-[var(--color-brand)]" />
            {topic.chapterRef}
          </span>
        </div>

        {/* Ultra-compact Quick Facts Strip */}
        <section
          aria-label="Key Facts at a Glance"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {topic.quickFacts.map((fact) => (
            <div
              key={fact.label}
              title={fact.hint}
              className="rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-2.5 py-2 shadow-2xs"
            >
              <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                {fact.label}
              </p>
              <p className="mt-0.5 text-xs font-extrabold leading-snug text-[var(--color-brand)] sm:text-sm">
                {fact.value}
              </p>
            </div>
          ))}
        </section>
      </div>

      {/* Horizontal Jump Links */}
      <nav aria-label="Jump to section" className="flex gap-1.5 overflow-x-auto pb-1">
        {tocItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="shrink-0 rounded-full border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-2.5 py-1 text-[11px] font-semibold text-[var(--color-ink-muted)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-brand)]"
          >
            {item.label}
          </a>
        ))}
      </nav>

      {/* Pure Uninterrupted Study Article */}
      <article className="reading-prose min-w-0 space-y-6 sm:space-y-7">
        {/* Overview */}
        <section className="rounded-xl border-l-4 border-[var(--color-brand)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-5">
          <h2 className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--color-brand)] sm:text-xs">
            {labels.overview}
          </h2>
          <p className="text-[var(--color-ink)]">{topic.overview}</p>
        </section>

        {/* Timeline Text Cards */}
        {topic.timeline && topic.timeline.length > 0 && (
          <section id="timeline" className="scroll-mt-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="font-serif text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
                {labels.timelineHeading}
              </h2>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(
                    new CustomEvent("sfj:open-visual", {
                      detail: { sectionId: "timeline" },
                    })
                  )
                }
                aria-label="View timeline visual"
                title="View related visual"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)] text-[var(--color-accent)] transition active:scale-95 lg:hidden"
              >
                <ImageIcon className="h-4 w-4" />
              </button>
            </div>
            <div className="relative space-y-3 border-l-2 border-[var(--color-brand)]/30 pl-4 sm:pl-6">
              {topic.timeline.map((event) => (
                <div
                  key={event.period}
                  className="relative rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 sm:rounded-2xl sm:p-4"
                >
                  <span className="absolute -left-[23px] top-5 h-3 w-3 rounded-full border-2 border-[var(--color-paper)] bg-[var(--color-brand)] sm:-left-[31px] sm:h-3.5 sm:w-3.5" />
                  <span className="inline-block rounded-md bg-[var(--color-brand-light)] px-2 py-0.5 text-[11px] font-bold text-[var(--color-brand)]">
                    {event.period}
                  </span>
                  <h3 className="mt-1.5 text-sm font-bold text-[var(--color-ink)] sm:text-base">
                    {event.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
                    {event.detail}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Content Sections */}
        {topic.sections.map((section, idx) => (
          <div key={section.id} className="space-y-5">
            <section
              id={section.id}
              className="scroll-mt-6 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  {section.badge && (
                    <span className="mb-1.5 inline-block rounded-full bg-[var(--color-surface-warm)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)] sm:text-[11px]">
                      {section.badge}
                    </span>
                  )}
                  <h2 className="font-serif text-lg font-bold leading-snug text-[var(--color-ink)] sm:text-xl">
                    {section.heading}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(
                      new CustomEvent("sfj:open-visual", {
                        detail: { sectionId: section.id },
                      })
                    )
                  }
                  aria-label={`View visual for ${section.heading}`}
                  title="View related visual"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)] text-[var(--color-accent)] transition active:scale-95 lg:hidden"
                >
                  <ImageIcon className="h-4 w-4" />
                </button>
              </div>
              <p className="mt-1.5 text-xs font-medium text-[var(--color-brand)] sm:text-sm">
                {section.summary}
              </p>

              <div className="mt-3 space-y-3 text-[var(--color-ink)]">
                {section.paragraphs.map((p, pIdx) => (
                  <p key={pIdx}>{p}</p>
                ))}
              </div>

              {section.bullets && section.bullets.length > 0 && (
                <ul className="mt-4 space-y-2 rounded-xl bg-[var(--color-paper)] p-3.5 sm:p-4">
                  {section.bullets.map((b, bIdx) => (
                    <li
                      key={bIdx}
                      className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-ink)] sm:text-sm"
                    >
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-brand)] sm:h-4 sm:w-4" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}

              {section.highlightBox && (
                <div
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3 text-xs leading-relaxed sm:p-4 sm:text-sm ${
                    section.highlightBox.tone === "exam"
                      ? "border-[var(--color-accent)]/35 bg-[var(--color-accent-light)] text-[var(--color-ink)]"
                      : section.highlightBox.tone === "tip"
                      ? "border-[var(--color-success)]/30 bg-[var(--color-success-light)]/70 text-[var(--color-ink)]"
                      : "border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/60 text-[var(--color-ink)]"
                  }`}
                >
                  {section.highlightBox.tone === "exam" ? (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                  ) : (
                    <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                  )}
                  <div>
                    <p className="font-bold text-[var(--color-ink)]">
                      {section.highlightBox.title}
                    </p>
                    <p className="mt-0.5">{section.highlightBox.content}</p>
                  </div>
                </div>
              )}
            </section>

            {idx === 2 && (
              <AdSlotCard compact slotName="Mid-Article Minimal Sponsor Card" />
            )}
          </div>
        ))}

        {/* Major Sites Comparison Table */}
        {topic.sitesTable && topic.sitesTable.length > 0 && (
          <section id="sites-table" className="scroll-mt-6">
            <h2 className="font-serif text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
              {labels.sitesHeading}
            </h2>
            <p className="mt-1 mb-3 text-xs text-[var(--color-ink-muted)] sm:text-sm">
              {labels.sitesHint}
            </p>

            <div className="overflow-x-auto rounded-2xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] shadow-2xs">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] text-[11px] font-bold uppercase tracking-wider text-[var(--color-ink)]">
                    <th className="px-3 py-2.5">{labels.colSite}</th>
                    <th className="px-3 py-2.5">{labels.colRiver}</th>
                    <th className="px-3 py-2.5">{labels.colLocation}</th>
                    <th className="px-3 py-2.5">{labels.colExcavator}</th>
                    <th className="px-3 py-2.5">{labels.colFinds}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border-soft)]">
                  {topic.sitesTable.map((row) => (
                    <tr
                      key={row.site}
                      className="transition hover:bg-[var(--color-brand-light)]/30"
                    >
                      <td className="px-3 py-2.5 font-bold text-[var(--color-brand)]">
                        {row.site}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--color-ink)]">
                        {row.river}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--color-ink-muted)]">
                        {row.state}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--color-ink-muted)]">
                        {row.excavator}
                      </td>
                      <td className="px-3 py-2.5 text-[var(--color-ink)]">
                        {row.majorFinds}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Memory Tricks */}
        {topic.memoryTricks && topic.memoryTricks.length > 0 && (
          <section id="memory-tricks" className="scroll-mt-6">
            <h2 className="mb-3 flex items-center gap-2 font-serif text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
              <Sparkles className="h-5 w-5 text-[var(--color-accent)]" />
              {labels.memoryHeading}
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {topic.memoryTricks.map((m) => (
                <div
                  key={m.title}
                  className="rounded-xl border border-[var(--color-accent)]/25 bg-[var(--color-accent-light)]/60 p-3.5 sm:rounded-2xl sm:p-4"
                >
                  <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
                    {m.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink)]">
                    {m.trick}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Quick Revision Checklist */}
        {topic.revisionChecklist && topic.revisionChecklist.length > 0 && (
          <section
            id="quick-revision"
            className="scroll-mt-6 rounded-2xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/55 p-4 sm:p-6"
          >
            <h2 className="mb-3 flex items-center gap-2 font-serif text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
              <ListChecks className="h-5 w-5 text-[var(--color-brand)]" />
              {labels.revisionHeading}
            </h2>
            <ul className="space-y-2 text-xs text-[var(--color-ink)] sm:text-sm">
              {topic.revisionChecklist.map((point) => (
                <li key={point} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-success)]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Interactive PYQ Quiz Modal Card */}
        <PYQModalTrigger
          questions={topic.pyqs}
          topicTitle={topic.shortTitle}
          variant="card"
        />

        {/* FAQs */}
        {topic.faqs.length > 0 && (
          <section id="faqs" className="scroll-mt-6">
            <h2 className="mb-3 font-serif text-xl font-bold text-[var(--color-ink)] sm:text-2xl">
              {labels.faqHeading}
            </h2>
            <div className="space-y-2.5">
              {topic.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 open:shadow-xs sm:rounded-2xl sm:p-4"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-xs font-bold text-[var(--color-ink)] sm:text-sm">
                    <span>{faq.question}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-ink-muted)] sm:text-sm">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* Previous / Next Topic Navigation */}
        <nav
          aria-label="Topic navigation"
          className="grid gap-2.5 border-t border-[var(--color-border-soft)] pt-5 pb-4 sm:grid-cols-2"
        >
          <div>
            {prevTopic &&
              (prevTopic.ready ? (
                <Link
                  href={prevTopic.href}
                  className="flex h-full items-center gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-3.5 py-2.5 text-left transition hover:border-[var(--color-brand)]"
                >
                  <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                      {isBn ? "পূর্ববর্তী অধ্যায়" : "Previous Topic"}
                    </span>
                    <span className="block truncate text-xs font-bold text-[var(--color-ink)] sm:text-sm">
                      {prevTopic.title}
                    </span>
                  </div>
                </Link>
              ) : (
                <div className="flex h-full items-center gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 px-3.5 py-2.5 opacity-70">
                  <ArrowLeft className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)]" />
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                      {isBn ? "পূর্ববর্তী (শীঘ্রই)" : "Previous (Coming Soon)"}
                    </span>
                    <span className="block truncate text-xs font-semibold text-[var(--color-ink-muted)] sm:text-sm">
                      {prevTopic.title}
                    </span>
                  </div>
                </div>
              ))}
          </div>

          <div className="sm:text-right">
            {nextTopic &&
              (nextTopic.ready ? (
                <Link
                  href={nextTopic.href}
                  className="flex h-full items-center justify-end gap-2.5 rounded-xl border border-[var(--color-brand)]/35 bg-[var(--color-brand-light)]/50 px-3.5 py-2.5 text-right transition hover:border-[var(--color-brand)]"
                >
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
                      {isBn ? "পরবর্তী অধ্যায়" : "Next Topic"}
                    </span>
                    <span className="block truncate text-xs font-bold text-[var(--color-ink)] sm:text-sm">
                      {nextTopic.title}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-brand)]" />
                </Link>
              ) : (
                <div className="flex h-full items-center justify-end gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 px-3.5 py-2.5 text-right opacity-70">
                  <div className="min-w-0">
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
                      {isBn ? "পরবর্তী (শীঘ্রই)" : "Next (Coming Soon)"}
                    </span>
                    <span className="block truncate text-xs font-semibold text-[var(--color-ink-muted)] sm:text-sm">
                      {nextTopic.title}
                    </span>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-[var(--color-ink-muted)]" />
                </div>
              ))}
          </div>
        </nav>
      </article>
    </div>
  );
}
