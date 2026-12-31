"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";

interface StoryStep {
  id: number;
  phase: string;
  years: string;
  title: string;
  summary: string;
  keyPoint: string;
  progress: number; // 0 to 100 along SVG timeline
  tradeActive: boolean;
  urbanLevel: number; // 1 to 3
  color: string;
}

const STORY_STEPS: StoryStep[] = [
  {
    id: 0,
    phase: "Stage 1 • Rise",
    years: "c. 3300 – 2600 BCE",
    title: "Early Harappan Farming Villages",
    summary:
      "Small agricultural villages grow along the Indus and Ghaggar-Hakra plains (Amri, Kot Diji, early Kalibangan). Craftsmen begin making wheel-turned pottery and copper tools.",
    keyPoint: "Transition from rural Neolithic life to proto-urban settlements.",
    progress: 14,
    tradeActive: false,
    urbanLevel: 1,
    color: "var(--color-brand)",
  },
  {
    id: 1,
    phase: "Stage 2 • Peak Urbanism",
    years: "c. 2500 – 1900 BCE",
    title: "Planned Cities: Citadel, Grid & Drains",
    summary:
      "Grand cities like Harappa, Mohenjo-daro, Dholavira, and Rakhigarhi flourish with standardized 1:2:4 burnt bricks, fortified citadels, Great Bath, and covered street drains.",
    keyPoint: "India's first urban civilization — Bronze Age peak.",
    progress: 48,
    tradeActive: false,
    urbanLevel: 3,
    color: "var(--color-accent)",
  },
  {
    id: 2,
    phase: "Stage 3 • Maritime Trade",
    years: "c. 2400 – 1900 BCE",
    title: "Overseas Trade: Meluha to Mesopotamia",
    summary:
      "From the Lothal tidal dockyard, Harappan ships sail across the Arabian Sea via Magan (Oman) and Dilmun (Bahrain) to Ur in Mesopotamia trading cotton, beads, ivory, and seals.",
    keyPoint: "No coins used — barter trade with cubical chert weights.",
    progress: 68,
    tradeActive: true,
    urbanLevel: 3,
    color: "var(--color-brand)",
  },
  {
    id: 3,
    phase: "Stage 4 • Decline",
    years: "c. 1900 – 1300 BCE",
    title: "Gradual De-urbanization & Migration",
    summary:
      "Drying of the Ghaggar-Hakra river, repeated floods, increasing aridity, and falling Mesopotamian trade cause cities to shrink. People shift eastward toward Gujarat, Haryana, and western UP.",
    keyPoint: "Multi-causal ecological decline (not a single sudden invasion).",
    progress: 92,
    tradeActive: false,
    urbanLevel: 1,
    color: "var(--color-danger)",
  },
];

const SPEEDS = [
  { label: "0.75x", ms: 4600 },
  { label: "1x", ms: 3400 },
  { label: "1.5x", ms: 2200 },
];

export function IVCAnimatedPlayer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const step = STORY_STEPS[stepIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % STORY_STEPS.length);
    }, SPEEDS[speedIdx].ms);
    return () => window.clearInterval(timer);
  }, [playing, speedIdx]);

  const handlePrev = () => {
    setPlaying(false);
    setStepIdx((prev) => (prev - 1 + STORY_STEPS.length) % STORY_STEPS.length);
  };

  const handleNext = () => {
    setPlaying(false);
    setStepIdx((prev) => (prev + 1) % STORY_STEPS.length);
  };

  const handleReset = () => {
    setPlaying(false);
    setStepIdx(0);
  };

  return (
    <section
      aria-label="Animated Harappan Civilization Explainer"
      className="flex h-full flex-col justify-between rounded-xl border border-[var(--color-brand)]/30 bg-[var(--color-surface)] p-4 shadow-xs sm:rounded-2xl sm:p-5"
    >
      {/* Header */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-brand)] text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-[var(--color-ink)] sm:text-base">
              Animated Explainer: Rise, Trade &amp; Decline
            </h3>
            <p className="text-[11px] text-[var(--color-ink-muted)] sm:text-xs">
              Press Play or step through each Harappan stage visually
            </p>
          </div>
        </div>

        <span className="rounded-full bg-[var(--color-brand-light)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--color-brand)]">
          Step {stepIdx + 1} / {STORY_STEPS.length}
        </span>
      </div>

      {/* Animated SVG Canvas */}
      <div className="flex min-h-[160px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2 sm:p-3">
        <svg
          viewBox="0 0 680 210"
          className="h-full w-full select-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={step.title}
        >
          {/* Horizon baseline */}
          <line
            x1="28"
            y1="158"
            x2="652"
            y2="158"
            stroke="var(--color-border-soft)"
            strokeWidth="2"
          />

          {/* Stage progress bar */}
          <line
            x1="40"
            y1="184"
            x2="640"
            y2="184"
            stroke="var(--color-border-soft)"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <line
            x1="40"
            y1="184"
            x2={40 + (600 * step.progress) / 100}
            y2="184"
            stroke="var(--color-brand)"
            strokeWidth="6"
            strokeLinecap="round"
            style={{ transition: "all 650ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          />

          {/* Milestone dots on progress track */}
          {STORY_STEPS.map((s, i) => {
            const x = 40 + (600 * s.progress) / 100;
            const active = i === stepIdx;
            const past = i < stepIdx;
            return (
              <g
                key={s.id}
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(i);
                }}
                className="cursor-pointer"
              >
                <circle
                  cx={x}
                  cy="184"
                  r={active ? 10 : 6}
                  fill={
                    active
                      ? "var(--color-accent)"
                      : past
                      ? "var(--color-brand)"
                      : "var(--color-surface)"
                  }
                  stroke={active ? "var(--color-accent)" : "var(--color-brand)"}
                  strokeWidth="2"
                  style={{ transition: "all 300ms ease" }}
                />
              </g>
            );
          })}

          {/* Dynamic Buildings (Urban Growth visual) */}
          <g style={{ transition: "opacity 500ms ease" }}>
            {/* Village Hut (always visible) */}
            <g transform="translate(55, 114)" opacity={step.urbanLevel >= 1 ? 1 : 0.2}>
              <polygon points="0,20 26,0 52,20" fill="var(--color-accent)" />
              <rect x="6" y="20" width="40" height="24" rx="2" fill="var(--color-surface-warm)" stroke="var(--color-accent)" strokeWidth="1.5" />
              <rect x="20" y="30" width="12" height="14" fill="var(--color-brand)" opacity="0.7" />
              <text x="26" y="58" textAnchor="middle" fill="var(--color-ink-muted)" fontSize="9.5" fontWeight="600">
                Village
              </text>
            </g>

            {/* Citadel & Great Bath (Peak & Trade) */}
            <g
              transform="translate(150, 74)"
              style={{
                opacity: step.urbanLevel >= 2 ? 1 : 0.25,
                transform: `translate(150px, ${step.urbanLevel >= 2 ? "74px" : "98px"})`,
                transition: "all 600ms cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            >
              <rect x="0" y="26" width="110" height="58" rx="4" fill="var(--color-brand-light)" stroke="var(--color-brand)" strokeWidth="2" />
              <rect x="-4" y="14" width="22" height="70" rx="2" fill="var(--color-brand)" />
              <rect x="92" y="14" width="22" height="70" rx="2" fill="var(--color-brand)" />
              <rect x="30" y="42" width="50" height="24" rx="3" fill="var(--color-brand)" opacity="0.8" />
              <text x="55" y="10" textAnchor="middle" fill="var(--color-brand)" fontSize="10" fontWeight="700">
                Citadel &amp; Bath
              </text>
            </g>

            {/* Lower Town Grid Blocks */}
            <g
              style={{
                opacity: step.urbanLevel >= 3 ? 1 : 0.22,
                transition: "opacity 600ms ease",
              }}
            >
              <rect x="292" y="114" width="38" height="44" rx="3" fill="var(--color-accent)" opacity="0.75" />
              <rect x="336" y="102" width="42" height="56" rx="3" fill="var(--color-accent)" opacity="0.9" />
              <rect x="384" y="120" width="36" height="38" rx="3" fill="var(--color-brand)" opacity="0.7" />
              <text x="356" y="92" textAnchor="middle" fill="var(--color-accent)" fontSize="10" fontWeight="700">
                Grid City
              </text>
            </g>
          </g>

          {/* Animated Maritime Trade Route (Active on Stage 3) */}
          <g
            style={{
              opacity: step.tradeActive ? 1 : 0.22,
              transition: "opacity 500ms ease",
            }}
          >
            <path
              d="M 430 132 Q 515 48 618 118"
              fill="none"
              stroke="var(--color-brand)"
              strokeWidth="3"
              strokeDasharray="8 6"
            >
              {step.tradeActive && (
                <animate
                  attributeName="stroke-dashoffset"
                  from="28"
                  to="0"
                  dur="1.2s"
                  repeatCount="indefinite"
                />
              )}
            </path>

            {/* Trade Ports */}
            <circle cx="430" cy="132" r="6" fill="var(--color-accent)" />
            <text x="430" y="150" textAnchor="middle" fill="var(--color-ink)" fontSize="9.5" fontWeight="700">
              Lothal
            </text>

            <circle cx="525" cy="84" r="5" fill="var(--color-brand)" />
            <text x="525" y="72" textAnchor="middle" fill="var(--color-brand)" fontSize="9.5" fontWeight="700">
              Dilmun / Magan
            </text>

            <circle cx="618" cy="118" r="6" fill="var(--color-accent)" />
            <text x="618" y="138" textAnchor="middle" fill="var(--color-ink)" fontSize="9.5" fontWeight="700">
              Mesopotamia
            </text>

            {/* Animated Boat Icon traveling along path */}
            <g>
              <polygon points="-10,0 10,0 7,6 -7,6" fill="var(--color-accent)" />
              <line x1="0" y1="0" x2="0" y2="-11" stroke="var(--color-ink)" strokeWidth="1.5" />
              <polygon points="0,-11 9,-4 0,-2" fill="var(--color-brand)" />
              {step.tradeActive ? (
                <animateMotion
                  dur="3s"
                  repeatCount="indefinite"
                  path="M 430 132 Q 515 48 618 118"
                />
              ) : (
                <animateTransform
                  attributeName="transform"
                  type="translate"
                  values="430 132"
                  dur="0.1s"
                  fill="freeze"
                />
              )}
            </g>
          </g>

          {/* Decline Migration Indicator (Stage 4) */}
          {stepIdx === 3 && (
            <g>
              <path
                d="M 270 50 Q 430 22 600 66"
                fill="none"
                stroke="var(--color-danger)"
                strokeWidth="2.5"
                strokeDasharray="6 5"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="22"
                  to="0"
                  dur="1.4s"
                  repeatCount="indefinite"
                />
              </path>
              <text
                x="435"
                y="30"
                textAnchor="middle"
                fill="var(--color-danger)"
                fontSize="10.5"
                fontWeight="700"
              >
                Eastward Migration → Gujarat, Haryana &amp; UP
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* Active Stage Description Card */}
      <div className="mt-3 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 p-3.5 sm:mt-4 sm:p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
            {step.phase}
          </span>
          <span className="rounded-md bg-[var(--color-surface)] px-2 py-0.5 text-[11px] font-bold text-[var(--color-brand)]">
            {step.years}
          </span>
        </div>
        <h4 className="mt-1 text-base font-extrabold text-[var(--color-ink)]">
          {step.title}
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink)] sm:text-sm">
          {step.summary}
        </p>
        <p className="mt-2 text-xs font-semibold text-[var(--color-brand)]">
          Exam Takeaway: {step.keyPoint}
        </p>
      </div>

      {/* Playback Control Bar */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 sm:mt-4">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous stage"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink)] transition hover:border-[var(--color-brand)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-brand)] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[var(--color-brand-dark)] sm:text-sm"
          >
            {playing ? (
              <>
                <Pause className="h-4 w-4" /> Pause
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Play Animation
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next stage"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink)] transition hover:border-[var(--color-brand)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            aria-label="Reset animation"
            title="Restart from Stage 1"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Speed Control */}
        <div
          className="inline-flex items-center gap-1 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[11px]"
          role="group"
          aria-label="Animation speed"
        >
          <span className="px-1.5 font-semibold text-[var(--color-ink-muted)]">
            Speed
          </span>
          {SPEEDS.map((sp, i) => (
            <button
              key={sp.label}
              type="button"
              onClick={() => setSpeedIdx(i)}
              className={`rounded-lg px-2 py-1 font-bold transition ${
                speedIdx === i
                  ? "bg-[var(--color-surface)] text-[var(--color-brand)] shadow-xs"
                  : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {sp.label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
