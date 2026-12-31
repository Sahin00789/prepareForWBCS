"use client";

import { useState } from "react";
import { Dna, Globe2, Hammer, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { WORLD_LAND_PATH } from "@/data/worldCoastline";

interface EvolutionStage {
  id: string;
  name: string;
  meaning: string;
  time: string;
  cc: number; // max 2000
  ccLabel: string;
  breakthrough: string;
  detail: string;
}

const EVOLUTION_STAGES: EvolutionStage[] = [
  {
    id: "australo",
    name: "Australopithecus",
    meaning: "Southern Ape (Proto-human)",
    time: "5.5 – 1.5M yrs ago",
    cc: 400,
    ccLabel: "400 cc",
    breakthrough: "Bipedal walking",
    detail: "Lived in eastern & southern Africa; last of the pre-human hominids.",
  },
  {
    id: "habilis",
    name: "Homo habilis",
    meaning: "Handy / Skilful Man",
    time: "2 – 1.5M yrs ago",
    cc: 600,
    ccLabel: "500–700 cc",
    breakthrough: "First fractured stone tools",
    detail: "First real human; broke stones into pieces and sharpened them as tools.",
  },
  {
    id: "erectus",
    name: "Homo erectus",
    meaning: "Upright Man",
    time: "1.8 – 1.6M yrs ago",
    cc: 1000,
    ccLabel: "800–1200 cc",
    breakthrough: "Hand Axe + Discovered Fire",
    detail: "Crafted distinctive hand axes, used fire, and migrated to China, South & SE Asia.",
  },
  {
    id: "sapiens",
    name: "Homo sapiens",
    meaning: "Wise Man (Neanderthal type)",
    time: "230,000 – 30,000 yrs ago",
    cc: 1500,
    ccLabel: "1200–1800 cc",
    breakthrough: "Early cultural adaptation",
    detail: "Short body, narrow forehead; evolved in Europe, Near East, and Old World.",
  },
  {
    id: "sapiens-sapiens",
    name: "Homo sapiens sapiens",
    meaning: "Modern Man",
    time: "115,000 yrs ago – present",
    cc: 1700,
    ccLabel: "1200–2000 cc",
    breakthrough: "Language (~50,000 BC) & Art",
    detail: "Large rounded braincase, thinner bones; Upper Palaeolithic blades, burins & cave art.",
  },
];

export function EvolutionLadderVisual() {
  const [selectedId, setSelectedId] = useState("erectus");
  const active =
    EVOLUTION_STAGES.find((s) => s.id === selectedId) ?? EVOLUTION_STAGES[0];

  return (
    <section
      aria-label="Interactive Human Evolution Ladder"
      className="flex h-full flex-col justify-between rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      <div className="mb-2.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
            <Dna className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
              Human Evolution &amp; Braincase (cc)
            </h3>
            <p className="text-[10px] text-[var(--color-ink-muted)] sm:text-[11px]">
              Click any hominid stage to compare brain size &amp; breakthroughs
            </p>
          </div>
        </div>
      </div>

      {/* Braincase Growth Bars */}
      <div className="flex flex-1 flex-col justify-evenly gap-1.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-3">
        {EVOLUTION_STAGES.map((stage) => {
          const isSelected = stage.id === active.id;
          const pct = Math.round((stage.cc / 2000) * 100);
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setSelectedId(stage.id)}
              className={`flex w-full items-center gap-2 rounded-lg px-2 py-1.5 text-left transition ${
                isSelected
                  ? "bg-[var(--color-brand-light)] ring-1 ring-[var(--color-brand)]"
                  : "hover:bg-[var(--color-surface-warm)]"
              }`}
            >
              <span className="w-28 shrink-0 truncate text-[11px] font-bold text-[var(--color-ink)] sm:w-32">
                {stage.name}
              </span>
              <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-[var(--color-surface-warm)]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    isSelected ? "bg-[var(--color-accent)]" : "bg-[var(--color-brand)]"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-16 shrink-0 text-right text-[10px] font-bold text-[var(--color-brand)]">
                {stage.ccLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* Selected Detail */}
      <div className="mt-2.5 rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)]/50 p-3">
        <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider">
          <span className="text-[var(--color-accent)]">{active.meaning}</span>
          <span className="text-[var(--color-brand)]">{active.time}</span>
        </div>
        <h4 className="mt-0.5 text-sm font-extrabold text-[var(--color-ink)]">
          {active.name} — {active.breakthrough}
        </h4>
        <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-ink)]">
          {active.detail}
        </p>
      </div>
    </section>
  );
}

interface PrehistoricSite {
  id: string;
  name: string;
  lon: number;
  lat: number;
  phase: string;
  detail: string;
  kind: "fossil" | "palaeolithic" | "mesolithic";
  labelSide?: "left" | "right" | "top" | "bottom";
}

const PREHISTORIC_SITES: PrehistoricSite[] = [
  {
    id: "soan",
    name: "Soan Valley",
    lon: 73.0,
    lat: 33.5,
    phase: "Lower Palaeolithic",
    detail: "Classic pebble/chopper & hand-axe industry in Punjab (Pakistan).",
    kind: "palaeolithic",
    labelSide: "right",
  },
  {
    id: "didwana",
    name: "Didwana",
    lon: 74.57,
    lat: 27.4,
    phase: "All 3 Palaeolithic Phases",
    detail: "Thar desert (Rajasthan) yielding Lower, Middle & Upper Palaeolithic tools.",
    kind: "palaeolithic",
    labelSide: "top",
  },
  {
    id: "bagor",
    name: "Bagor",
    lon: 74.38,
    lat: 25.35,
    phase: "Mesolithic (~5000 BC)",
    detail: "Distinctive microliths & earliest animal domestication in Rajasthan.",
    kind: "mesolithic",
    labelSide: "left",
  },
  {
    id: "belan",
    name: "Belan Valley",
    lon: 82.0,
    lat: 24.9,
    phase: "Lower & Middle Palaeolithic",
    detail: "Vindhyan foothills (UP) rich in stone tools & cattle/deer fossils.",
    kind: "palaeolithic",
    labelSide: "right",
  },
  {
    id: "bhimbetka",
    name: "Bhimbetka",
    lon: 77.61,
    lat: 22.94,
    phase: "Upper Palaeolithic & Mesolithic",
    detail: "500+ painted rock shelters (45 km south of Bhopal, MP) across 10 sq km.",
    kind: "mesolithic",
    labelSide: "top",
  },
  {
    id: "hathnora",
    name: "Hathnora",
    lon: 77.87,
    lat: 22.87,
    phase: "Middle Pleistocene (1982)",
    detail: "Narmada valley (MP) — archaic Homo sapiens hominid skull.",
    kind: "fossil",
    labelSide: "right",
  },
  {
    id: "adamgarh",
    name: "Adamgarh",
    lon: 77.72,
    lat: 22.72,
    phase: "Mesolithic (~5000 BC)",
    detail: "Narmada valley (MP) — earliest animal domestication & rock shelters.",
    kind: "mesolithic",
    labelSide: "bottom",
  },
  {
    id: "bori",
    name: "Bori",
    lon: 74.08,
    lat: 19.12,
    phase: "Lower Palaeolithic (600,000 BC)",
    detail: "Earliest Lower Palaeolithic artefacts in India (Maharashtra).",
    kind: "palaeolithic",
    labelSide: "left",
  },
  {
    id: "nagarjuna",
    name: "Nagarjunakonda",
    lon: 79.31,
    lat: 16.52,
    phase: "Lower Palaeolithic",
    detail: "Important Lower Palaeolithic site in Andhra Pradesh.",
    kind: "palaeolithic",
    labelSide: "right",
  },
  {
    id: "fahien",
    name: "Fa Hien Cave",
    lon: 80.22,
    lat: 6.65,
    phase: "Upper Palaeolithic (34,000 yrs)",
    detail: "Sri Lanka — earliest Homo sapiens sapiens fossils & coastal migration proof.",
    kind: "fossil",
    labelSide: "right",
  },
];

export function PrehistoricAtlasMap() {
  const [zoom, setZoom] = useState<"subcontinent" | "world">("subcontinent");
  const [selectedId, setSelectedId] = useState("hathnora");

  const selected =
    PREHISTORIC_SITES.find((s) => s.id === selectedId) ?? PREHISTORIC_SITES[0];

  const viewBox = zoom === "subcontinent" ? "668 148 112 100" : "0 0 1000 500";
  const scale = zoom === "subcontinent" ? 1 : 4.2;

  return (
    <section
      aria-label="Borderless World Map of Prehistoric Indian Sites"
      className="flex h-full flex-col rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
            <Globe2 className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
              Prehistoric Sites Atlas (Borderless World Map)
            </h3>
            <p className="text-[10px] text-[var(--color-ink-muted)]">
              Click any pin — zoom out to trace African coastal migration
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[10px]">
          <button
            type="button"
            onClick={() => setZoom("subcontinent")}
            className={`rounded-md px-2 py-0.5 font-semibold ${
              zoom === "subcontinent"
                ? "bg-[var(--color-brand)] text-white"
                : "text-[var(--color-ink-muted)]"
            }`}
          >
            Subcontinent
          </button>
          <button
            type="button"
            onClick={() => setZoom("world")}
            className={`rounded-md px-2 py-0.5 font-semibold ${
              zoom === "world"
                ? "bg-[var(--color-brand)] text-white"
                : "text-[var(--color-ink-muted)]"
            }`}
          >
            World
          </button>
        </div>
      </div>

      <div className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-brand-light)]/55">
        <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)]/95 p-1 shadow-xs">
          <button
            type="button"
            onClick={() => setZoom("subcontinent")}
            aria-label="Zoom in"
            className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom("world")}
            aria-label="Zoom out"
            className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom("subcontinent")}
            aria-label="Reset zoom"
            className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>

        <svg
          viewBox={viewBox}
          className="h-full w-full select-none transition-all duration-500 ease-out"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Borderless world map cropped to South Asia showing Stone Age sites"
        >
          <path
            d={WORLD_LAND_PATH}
            fill="var(--color-paper)"
            stroke="var(--color-brand)"
            strokeOpacity="0.45"
            strokeWidth={0.35 * scale}
          />
          {zoom === "world" && (
            <path
              d="M 598,255 Q 665,260 722,232"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth={1.6}
              strokeDasharray="4 3"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="14"
                to="0"
                dur="1.4s"
                repeatCount="indefinite"
              />
            </path>
          )}
          {PREHISTORIC_SITES.map((site) => {
            const x = ((site.lon + 180) / 360) * 1000;
            const y = ((90 - site.lat) / 180) * 500;
            const active = site.id === selected.id;
            const fill =
              site.kind === "fossil"
                ? "var(--color-accent)"
                : site.kind === "mesolithic"
                ? "var(--color-success)"
                : "var(--color-brand)";
            return (
              <g
                key={site.id}
                onClick={() => setSelectedId(site.id)}
                onMouseEnter={() => setSelectedId(site.id)}
                className="cursor-pointer"
              >
                {active && (
                  <circle cx={x} cy={y} r={3.2 * scale} fill={fill} fillOpacity="0.22" />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={(active ? 1.85 : 1.35) * scale}
                  fill={fill}
                  stroke="var(--color-surface)"
                  strokeWidth={0.45 * scale}
                />
                {zoom === "subcontinent" && (() => {
                  const side = site.labelSide ?? "right";
                  const lx =
                    side === "left"
                      ? x - 2.1 * scale
                      : side === "right"
                      ? x + 2.1 * scale
                      : x;
                  const ly =
                    side === "top"
                      ? y - 2.3 * scale
                      : side === "bottom"
                      ? y + 3.8 * scale
                      : y + 0.7 * scale;
                  const anchor =
                    side === "left"
                      ? "end"
                      : side === "right"
                      ? "start"
                      : "middle";
                  return (
                    <text
                      x={lx}
                      y={ly}
                      textAnchor={anchor}
                      fill="var(--color-ink)"
                      fontSize={(active ? 2.6 : 2.15) * scale}
                      fontWeight={active ? "800" : "600"}
                    >
                      {site.name}
                    </text>
                  );
                })()}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 p-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
          {selected.phase}
        </p>
        <h4 className="mt-0.5 text-sm font-extrabold text-[var(--color-ink)]">
          {selected.name}
        </h4>
        <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-ink)]">
          {selected.detail}
        </p>
      </div>
    </section>
  );
}

const TOOL_PHASES = [
  {
    id: "lower",
    title: "Lower Palaeolithic",
    years: "600,000 – 150,000 BC",
    tools: "Hand axes, Cleavers, Choppers",
    use: "Chopping, digging & skinning in core stone.",
  },
  {
    id: "middle",
    title: "Middle Palaeolithic",
    years: "150,000 – 35,000 BC",
    tools: "Flake Blades, Points, Borers, Scrapers",
    use: "Lighter flake industries along Narmada & Belan.",
  },
  {
    id: "upper",
    title: "Upper Palaeolithic",
    years: "35,000 – 10,000 BC",
    tools: "Blades & Burins",
    use: "Precision flint tools + 566 sites + Bhimbetka art.",
  },
  {
    id: "mesolithic",
    title: "Mesolithic Age",
    years: "9000 – 4000 BC",
    tools: "Microliths (Tiny Geometric Tools)",
    use: "Hunting, fishing & first animal domestication (~5000 BC).",
  },
];

export function StoneToolProgressionCard() {
  const [idx, setIdx] = useState(0);
  const current = TOOL_PHASES[idx];

  return (
    <section
      aria-label="Stone Age Tool Progression"
      className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4 lg:h-full"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
          <Hammer className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
            Stone Tool Evolution (Interactive)
          </h3>
          <p className="text-[10px] text-[var(--color-ink-muted)]">
            Heavy core &rarr; Flakes &rarr; Blades &rarr; Tiny Microliths
          </p>
        </div>
      </div>

      {/* Interactive Graphical SVG Tool Canvas (Museum-grade flint & chert shading) */}
      <div className="flex min-h-[155px] flex-1 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2.5 sm:p-3">
        <svg
          viewBox="0 0 460 185"
          className="h-full max-h-[205px] w-full select-none lg:max-h-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={`Illustration of ${current.tools}`}
        >
          <defs>
            <linearGradient id="flint-warm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#92400e" />
            </linearGradient>
            <linearGradient id="flint-slate" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#bae6fd" />
              <stop offset="50%" stopColor="#0f4c5c" />
              <stop offset="100%" stopColor="#082f49" />
            </linearGradient>
            <filter id="tool-shadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.16" />
            </filter>
          </defs>

          <rect x="8" y="8" width="444" height="169" rx="12" fill="var(--color-surface-warm)" fillOpacity="0.35" stroke="var(--color-border-soft)" strokeWidth="1" />
          <line x1="28" y1="146" x2="432" y2="146" stroke="var(--color-border-soft)" strokeWidth="1.5" strokeDasharray="4 3" />

          {current.id === "lower" && (
            <g filter="url(#tool-shadow)">
              {/* Acheulean Hand Axe with flake scars */}
              <path
                d="M 135,20 C 168,52 178,102 158,128 C 142,142 108,142 92,128 C 72,102 86,52 135,20 Z"
                fill="url(#flint-warm)"
                stroke="#78350f"
                strokeWidth="2"
              />
              {/* Knapped flake-scar facets */}
              <path d="M 135,24 L 122,64 L 146,84 L 114,112 M 122,64 L 96,92 M 146,84 L 160,114" fill="none" stroke="#fef3c7" strokeOpacity="0.65" strokeWidth="1.4" />
              <text x="125" y="165" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                Acheulean Hand Axe (Core)
              </text>

              {/* Broad Cleaver */}
              <path
                d="M 272,30 L 358,30 L 346,126 C 336,138 294,138 284,126 Z"
                fill="url(#flint-slate)"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <path d="M 275,44 L 355,44 M 288,76 Q 315,92 342,76" fill="none" stroke="#e0f2fe" strokeOpacity="0.6" strokeWidth="1.4" />
              <text x="315" y="165" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                Core Cleaver
              </text>
            </g>
          )}

          {current.id === "middle" && (
            <g filter="url(#tool-shadow)">
              {/* Flake Scraper */}
              <path
                d="M 80,50 Q 142,26 184,72 Q 172,126 108,132 Q 64,110 80,50 Z"
                fill="url(#flint-slate)"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <path d="M 94,64 Q 134,56 164,84 M 102,102 Q 136,110 158,96" fill="none" stroke="#e0f2fe" strokeOpacity="0.6" strokeWidth="1.5" />
              <text x="128" y="165" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                Retouched Flake Scraper
              </text>

              {/* Flake Point / Borer */}
              <path
                d="M 320,22 L 364,126 L 320,114 L 276,126 Z"
                fill="url(#flint-warm)"
                stroke="#78350f"
                strokeWidth="2"
              />
              <line x1="320" y1="24" x2="320" y2="114" stroke="#fef3c7" strokeOpacity="0.7" strokeWidth="1.5" />
              <text x="320" y="165" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                Flake Point / Borer
              </text>
            </g>
          )}

          {current.id === "upper" && (
            <g filter="url(#tool-shadow)">
              {/* Long Parallel-Sided Flint Blade */}
              <path
                d="M 118,20 L 148,24 L 150,132 L 116,132 Z"
                fill="url(#flint-slate)"
                stroke="#0f172a"
                strokeWidth="2"
              />
              <line x1="133" y1="22" x2="133" y2="132" stroke="#e0f2fe" strokeOpacity="0.75" strokeWidth="1.6" />
              <text x="133" y="165" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                Parallel Flint Blade
              </text>

              {/* Chisel-Tipped Burin */}
              <path
                d="M 310,20 L 334,42 L 332,132 L 296,132 L 298,46 Z"
                fill="url(#flint-warm)"
                stroke="#78350f"
                strokeWidth="2"
              />
              <line x1="312" y1="24" x2="312" y2="132" stroke="#fef3c7" strokeOpacity="0.7" strokeWidth="1.4" />
              <text x="314" y="165" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                Chisel Burin (Engraving)
              </text>
            </g>
          )}

          {current.id === "mesolithic" && (
            <g filter="url(#tool-shadow)">
              {/* Hafted Wooden Sickle with Microliths + Geometric Shapes */}
              <path d="M 55,112 Q 115,38 196,62 L 190,74 Q 118,54 68,120 Z" fill="#92400e" stroke="#451a03" strokeWidth="1.5" />
              <polygon points="104,64 120,56 126,68" fill="url(#flint-slate)" />
              <polygon points="134,56 152,53 154,66" fill="url(#flint-slate)" />
              <polygon points="164,54 182,56 178,68" fill="url(#flint-slate)" />
              <text x="126" y="165" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="800">
                Hafted Composite Tool
              </text>

              {/* Geometric Microliths (Triangle, Trapeze, Lunate) */}
              <polygon points="248,74 276,126 226,126" fill="url(#flint-warm)" stroke="#78350f" strokeWidth="1.6" />
              <polygon points="304,80 344,80 356,126 292,126" fill="url(#flint-slate)" stroke="#0f172a" strokeWidth="1.6" />
              <path d="M 374,124 Q 402,66 430,124 Q 402,108 374,124 Z" fill="url(#flint-warm)" stroke="#78350f" strokeWidth="1.6" />
              <text x="336" y="165" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="800">
                Microliths (1–3 cm)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {TOOL_PHASES.map((p, i) => (
          <button
            key={p.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-bold transition ${
              i === idx
                ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                : "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-brand)]"
            }`}
          >
            {p.title.replace(" Palaeolithic", "")}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/50 p-3">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
          <span>{current.title}</span>
          <span>{current.years}</span>
        </div>
        <p className="mt-0.5 text-xs font-extrabold text-[var(--color-ink)] sm:text-sm">
          Tools: {current.tools}
        </p>
        <p className="mt-0.5 text-xs text-[var(--color-ink)]">{current.use}</p>
      </div>
    </section>
  );
}
