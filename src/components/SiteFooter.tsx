"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStudyPreferences } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";
import { BrandLogo } from "@/components/BrandLogo";

export function SiteFooter() {
  const pathname = usePathname();
  const { prefs, hydrated } = useStudyPreferences();
  const t = UI_TEXT[hydrated ? prefs.lang : "en"];

  // Hide global footer on topic reading pages (/exams/[exam]/[subject]/[module]/[topic])
  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] === "exams" && segments.length >= 5) {
    return null;
  }

  return (
    <footer className="mt-10 border-t border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] sm:mt-14">
      <div className="w-full px-3 py-7 sm:px-5 sm:py-10 lg:px-8 xl:px-10">
        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 text-[var(--color-ink)]">
              <BrandLogo size="sm" />
              <span className="text-base font-extrabold">PrepareForWBCS</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              {t.footerDesc}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--color-ink)]">
              {t.privacySources}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)]">
              No account, no backend database, and no tracking cookies. Study
              notes and Previous Year Questions are structured from standard
              recommended reference books and WBPSC exam papers.
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-1.5 border-t border-[var(--color-border-soft)] pt-4 text-xs text-[var(--color-ink-muted)] sm:mt-8 sm:flex-row sm:items-center sm:pt-6">
          <p>&copy; {new Date().getFullYear()} PrepareForWBCS. Built for focused aspirants.</p>
          <p>Preferences stored locally via browser storage.</p>
        </div>
      </div>
    </footer>
  );
}
