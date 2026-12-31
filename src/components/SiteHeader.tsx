"use client";

import Link from "next/link";
import { Moon, Sun, Bookmark, Languages } from "lucide-react";
import { useStudyPreferences, FontScale } from "@/lib/storage";
import { UI_TEXT } from "@/lib/i18n";
import { BrandLogo } from "@/components/BrandLogo";

const FONT_OPTIONS: { value: FontScale; label: string; title: string }[] = [
  { value: "sm", label: "A-", title: "Smaller reading text" },
  { value: "md", label: "A", title: "Default reading text" },
  { value: "lg", label: "A+", title: "Larger reading text" },
];

export function SiteHeader() {
  const { prefs, hydrated, toggleTheme, setFontScale, setLang } =
    useStudyPreferences();

  const lang = hydrated ? prefs.lang : "en";
  const t = UI_TEXT[lang];

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--color-border-soft)] bg-[var(--color-surface)]/95 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-surface)]/85">
      <div className="flex h-13 w-full items-center justify-between gap-2 px-3 sm:h-15 sm:px-5 lg:px-8 xl:px-10">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 text-[var(--color-ink)] transition hover:opacity-90"
        >
          <BrandLogo />
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight sm:text-base">
              PrepareForWBCS
            </span>
            <span className="hidden text-[11px] font-medium text-[var(--color-ink-muted)] sm:block">
              {t.siteTagline}
            </span>
          </div>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          {/* English / Bengali Language Toggle */}
          <div
            className="inline-flex items-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5"
            role="group"
            aria-label="Language toggle"
          >
            <span className="hidden pl-1.5 pr-0.5 text-[var(--color-ink-muted)] sm:inline-flex">
              <Languages className="h-3.5 w-3.5" />
            </span>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 sm:text-xs ${
                lang === "en"
                  ? "bg-[var(--color-brand)] text-white shadow-sm"
                  : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLang("bn")}
              aria-pressed={lang === "bn"}
              className={`rounded-md px-2 py-1 text-[11px] font-semibold transition sm:px-2.5 sm:text-xs ${
                lang === "bn"
                  ? "bg-[var(--color-brand)] text-white shadow-sm"
                  : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              বাংলা
            </button>
          </div>

          {/* Font Size Switcher (desktop/tablet) */}
          <div
            className="hidden items-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 sm:flex"
            role="group"
            aria-label="Reading text size"
          >
            {FONT_OPTIONS.map((opt) => {
              const active = hydrated && prefs.fontScale === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setFontScale(opt.value)}
                  title={opt.title}
                  className={`rounded-md px-2 py-1 text-xs font-semibold transition ${
                    active
                      ? "bg-[var(--color-surface)] text-[var(--color-ink)] shadow-sm"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          {/* Bookmark Counter */}
          <Link
            href="/#study-tracker"
            className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] px-2 py-1 text-xs font-medium text-[var(--color-ink-muted)] transition hover:bg-[var(--color-surface-warm)] hover:text-[var(--color-ink)] sm:gap-1.5 sm:px-2.5 sm:py-1.5"
            title={t.bookmarkTitle}
          >
            <Bookmark className="h-3.5 w-3.5 text-[var(--color-accent)]" />
            <span>{hydrated ? prefs.bookmarks.length : 0}</span>
          </Link>

          {/* Light / Dark Mode Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle light or dark mode"
            title={prefs.theme === "dark" ? t.lightMode : t.darkMode}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] text-[var(--color-ink)] transition hover:border-[var(--color-brand)] sm:h-9 sm:w-9"
          >
            {hydrated && prefs.theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
