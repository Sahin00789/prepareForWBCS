"use client";

import { useEffect, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Globe2,
  Hammer,
  Home,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import { WORLD_LAND_PATH } from "@/data/worldCoastline";

/* -------------------------------------------------------------------------- */
/* 1. Animated Neolithic Revolution Player                                    */
/* -------------------------------------------------------------------------- */

const NEO_STEPS = [
  {
    id: 0,
    phase: "Stage 1 • 7000 BC",
    years: "7000 – 5500 BC",
    title: "Mehrgarh: Aceramic Farming & Mud-Brick Granaries",
    summary:
      "On the Bolan river ('bread basket' of Baluchistan), settlers grow wheat & barley, domesticate goats/sheep/cattle, and store grain in compartmented mud-brick granaries — with NO pottery yet.",
    takeaway: "Earliest Neolithic site in the Indian subcontinent (7000 BC).",
    progress: 16,
    wheelActive: false,
    ashActive: false,
    pitActive: false,
  },
  {
    id: 1,
    phase: "Stage 2 • 4500 BC",
    years: "5000 – 4500+ BC",
    title: "Potter's Wheel & Vindhyan Rice (Koldihwa)",
    summary:
      "After 5500 BC floods, Mehrgarh resumes (5000 BC) and adopts the potter's wheel after 4500 BC (spreading from West Asia). Meanwhile Koldihwa & Mahagara (UP) cultivate rice (~5000 BC).",
    takeaway: "Potter's wheel multiplied painted pottery across settlements.",
    progress: 45,
    wheelActive: true,
    ashActive: false,
    pitActive: false,
  },
  {
    id: 2,
    phase: "Stage 3 • 2700 – 2000 BC",
    years: "2700 – 2000 BC",
    title: "Kashmir Pit-Dwellings & Chirand Bone Tools",
    summary:
      "At Burzahom (2700 BC), lakeside pit-dwellers use coarse grey pottery, bone tools, NO microliths, and bury dogs with masters. Chirand (2000 BC) crafts deer-antler tools at the 4-river junction.",
    takeaway: "Only two extensive bone-tool zones: Kashmir & Chirand (Bihar).",
    progress: 72,
    wheelActive: false,
    ashActive: false,
    pitActive: true,
  },
  {
    id: 3,
    phase: "Stage 4 • 2400 – 1000 BC",
    years: "2400 – 1000 BC",
    title: "South Indian Granite Camps & Ash Mounds",
    summary:
      "850+ settlements flourish south of Godavari (Maski, Brahmagiri, Hallur, Piklihal, Utnur, Paiyampalli). Cattle-herders burn seasonal cowpens before moving, leaving ash mounds.",
    takeaway: "Grew ragi & horse gram (kulathi); limited to hills by stone tools.",
    progress: 94,
    wheelActive: false,
    ashActive: true,
    pitActive: false,
  },
];

const SPEEDS = [
  { label: "0.75x", ms: 4600 },
  { label: "1x", ms: 3400 },
  { label: "1.5x", ms: 2200 },
];

export function NeolithicRevolutionPlayer() {
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speedIdx, setSpeedIdx] = useState(1);

  const step = NEO_STEPS[stepIdx];

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((p) => (p + 1) % NEO_STEPS.length);
    }, SPEEDS[speedIdx].ms);
    return () => window.clearInterval(timer);
  }, [playing, speedIdx]);

  return (
    <section
      aria-label="Animated Neolithic Revolution Explainer"
      className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-brand)]/30 bg-[var(--color-surface)] p-3.5 shadow-xs sm:rounded-2xl sm:p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-brand)] text-white">
            <Sparkles className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
              Neolithic Evolution (Animated)
            </h3>
            <p className="text-[10px] text-[var(--color-ink-muted)]">
              Mehrgarh 7000 BC &rarr; Wheel 4500 BC &rarr; Burzahom &rarr; Ash Mounds
            </p>
          </div>
        </div>
        <span className="rounded-full bg-[var(--color-brand-light)] px-2 py-0.5 text-[10px] font-bold text-[var(--color-brand)]">
          {stepIdx + 1} / {NEO_STEPS.length}
        </span>
      </div>

      {/* Animated SVG Canvas */}
      <div className="flex min-h-[150px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2">
        <svg
          viewBox="0 0 640 190"
          className="h-full w-full select-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={step.title}
        >
          <line x1="24" y1="142" x2="616" y2="142" stroke="var(--color-border-soft)" strokeWidth="2" />
          <line x1="40" y1="168" x2="600" y2="168" stroke="var(--color-border-soft)" strokeWidth="6" strokeLinecap="round" />
          <line
            x1="40"
            y1="168"
            x2={40 + (560 * step.progress) / 100}
            y2="168"
            stroke="var(--color-brand)"
            strokeWidth="6"
            strokeLinecap="round"
            style={{ transition: "all 600ms cubic-bezier(0.22, 1, 0.36, 1)" }}
          />
          {NEO_STEPS.map((s, i) => {
            const x = 40 + (560 * s.progress) / 100;
            const active = i === stepIdx;
            return (
              <circle
                key={s.id}
                cx={x}
                cy="168"
                r={active ? 9 : 5.5}
                fill={active ? "var(--color-accent)" : i < stepIdx ? "var(--color-brand)" : "var(--color-surface)"}
                stroke={active ? "var(--color-accent)" : "var(--color-brand)"}
                strokeWidth="2"
                className="cursor-pointer"
                onClick={() => {
                  setPlaying(false);
                  setStepIdx(i);
                }}
              />
            );
          })}

          {/* 1. Mehrgarh Compartmented Granary */}
          <g transform="translate(46, 78)" opacity={stepIdx === 0 ? 1 : 0.35}>
            <rect x="0" y="14" width="96" height="50" rx="3" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="2" />
            <line x1="32" y1="14" x2="32" y2="64" stroke="var(--color-accent)" strokeWidth="1.5" />
            <line x1="64" y1="14" x2="64" y2="64" stroke="var(--color-accent)" strokeWidth="1.5" />
            <text x="48" y="8" textAnchor="middle" fill="var(--color-accent)" fontSize="9.5" fontWeight="700">
              Mehrgarh Granary
            </text>
          </g>

          {/* 2. Spinning Potter's Wheel (Stage 2) */}
          <g transform="translate(225, 92)" opacity={step.wheelActive ? 1 : 0.3}>
            <ellipse cx="0" cy="36" rx="34" ry="10" fill="var(--color-brand-light)" stroke="var(--color-brand)" strokeWidth="2" />
            <path d="M -14,34 C -20,16 -10,4 0,4 C 10,4 20,16 14,34 Z" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="2" />
            {step.wheelActive && (
              <path d="M -42,36 A 42,14 0 0 1 42,36" fill="none" stroke="var(--color-brand)" strokeWidth="2" strokeDasharray="5 4">
                <animate attributeName="stroke-dashoffset" from="18" to="0" dur="1s" repeatCount="indefinite" />
              </path>
            )}
            <text x="0" y="-6" textAnchor="middle" fill="var(--color-brand)" fontSize="9.5" fontWeight="700">
              Potter&apos;s Wheel (4500 BC)
            </text>
          </g>

          {/* 3. Burzahom Pit-Dwelling (Stage 3) */}
          <g transform="translate(325, 86)" opacity={step.pitActive ? 1 : 0.3}>
            <path d="M 0,56 L 16,18 L 88,18 L 104,56" fill="var(--color-brand-light)" stroke="var(--color-brand)" strokeWidth="2" />
            <polygon points="10,18 52,-4 94,18" fill="var(--color-accent)" opacity="0.85" />
            <text x="52" y="-10" textAnchor="middle" fill="var(--color-ink)" fontSize="9.5" fontWeight="700">
              Burzahom Pit House
            </text>
          </g>

          {/* 4. Piklihal Ash Mound (Stage 4) */}
          <g transform="translate(476, 86)" opacity={step.ashActive ? 1 : 0.3}>
            <path d="M 6,56 Q 58,8 110,56 Z" fill="var(--color-surface-warm)" stroke="var(--color-accent)" strokeWidth="2" />
            {step.ashActive && (
              <path d="M 46,24 Q 52,8 58,20 Q 64,6 70,24" fill="none" stroke="var(--color-danger)" strokeWidth="2.2">
                <animate attributeName="opacity" values="0.4;1;0.4" dur="1.4s" repeatCount="indefinite" />
              </path>
            )}
            <text x="58" y="4" textAnchor="middle" fill="var(--color-accent)" fontSize="9.5" fontWeight="700">
              Piklihal Ash Mound
            </text>
          </g>
        </svg>
      </div>

      {/* Active Description */}
      <div className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 p-3">
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider">
          <span className="text-[var(--color-accent)]">{step.phase}</span>
          <span className="text-[var(--color-brand)]">{step.years}</span>
        </div>
        <h4 className="mt-0.5 text-sm font-extrabold text-[var(--color-ink)]">
          {step.title}
        </h4>
        <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-ink)]">
          {step.summary}
        </p>
        <p className="mt-1 text-[11px] font-semibold text-[var(--color-brand)]">
          Exam Key: {step.takeaway}
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((p) => (p - 1 + NEO_STEPS.length) % NEO_STEPS.length);
            }}
            aria-label="Previous stage"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--color-brand)] px-3 py-1.5 text-xs font-semibold text-white"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "Pause" : "Play"}
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx((p) => (p + 1) % NEO_STEPS.length);
            }}
            aria-label="Next stage"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setStepIdx(0);
            }}
            aria-label="Reset"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink-muted)]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="inline-flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[10px]">
          {SPEEDS.map((sp, i) => (
            <button
              key={sp.label}
              type="button"
              onClick={() => setSpeedIdx(i)}
              className={`rounded px-1.5 py-0.5 font-bold ${
                speedIdx === i ? "bg-[var(--color-surface)] text-[var(--color-brand)]" : "text-[var(--color-ink-muted)]"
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

/* -------------------------------------------------------------------------- */
/* 2. Borderless Natural Earth Neolithic Sites Atlas                          */
/* -------------------------------------------------------------------------- */

interface NeoSitePin {
  id: string;
  name: string;
  lon: number;
  lat: number;
  group: string;
  detail: string;
  kind: "nw" | "ne" | "south";
  labelDx: number;
  labelDy: number;
  anchor: "start" | "end" | "middle";
}

const NEO_PINS: NeoSitePin[] = [
  {
    id: "burzahom",
    name: "Burzahom",
    lon: 74.88,
    lat: 34.17,
    group: "North-West (Kashmir, 2700 BC)",
    detail: "Pit-dwellings, coarse grey pottery, bone tools, NO microliths, dog buried with master.",
    kind: "nw",
    labelDx: -2.4,
    labelDy: -2.2,
    anchor: "end",
  },
  {
    id: "gufkral",
    name: "Gufkral",
    lon: 75.01,
    lat: 33.9,
    group: "North-West (Kashmir)",
    detail: "'Cave of the potter' (41 km SW of Srinagar); agriculture, animal husbandry & bone tools.",
    kind: "nw",
    labelDx: 2.6,
    labelDy: 1.6,
    anchor: "start",
  },
  {
    id: "mehrgarh",
    name: "Mehrgarh",
    lon: 67.62,
    lat: 29.38,
    group: "North-West (Baluchistan, 7000 BC)",
    detail: "Bolan river ('bread basket'); wheat, barley, cattle/sheep/goats, mud-brick granaries, potter's wheel after 4500 BC.",
    kind: "nw",
    labelDx: -2.2,
    labelDy: 0.6,
    anchor: "end",
  },
  {
    id: "koldihwa",
    name: "Koldihwa",
    lon: 82.0,
    lat: 24.91,
    group: "Vindhyan / North-East (UP, ~5000 BC)",
    detail: "Allahabad district; famous with Mahagara for 5th millennium BC rice cultivation.",
    kind: "ne",
    labelDx: -2.4,
    labelDy: 1.2,
    anchor: "end",
  },
  {
    id: "chirand",
    name: "Chirand",
    lon: 84.82,
    lat: 25.73,
    group: "Gangetic / North-East (Bihar, 2000 BC)",
    detail: "Confluence of Ganga–Son–Gandak–Ghaghra; deer-antler bone tools & scarce stone.",
    kind: "ne",
    labelDx: 0,
    labelDy: -2.6,
    anchor: "middle",
  },
  {
    id: "daojali",
    name: "Daojali Hading",
    lon: 93.15,
    lat: 25.43,
    group: "North-East (Assam / Meghalaya)",
    detail: "Polished rectangular-butt axes, shouldered hoes & cord-marked pottery.",
    kind: "ne",
    labelDx: -2.4,
    labelDy: 2.2,
    anchor: "end",
  },
  {
    id: "piklihal",
    name: "Piklihal",
    lon: 76.55,
    lat: 16.05,
    group: "South India (Karnataka, 2400–1000 BC)",
    detail: "Cattle-herder seasonal cowpens set afire to form ash mounds & habitation sites.",
    kind: "south",
    labelDx: -2.8,
    labelDy: -2.0,
    anchor: "end",
  },
  {
    id: "utnur",
    name: "Utnur",
    lon: 78.96,
    lat: 16.08,
    group: "South India (Telangana / AP)",
    detail: "Famous Neolithic ash mound site south of the Godavari river.",
    kind: "south",
    labelDx: 2.6,
    labelDy: -1.4,
    anchor: "start",
  },
  {
    id: "maski",
    name: "Maski / Hallur",
    lon: 76.65,
    lat: 15.95,
    group: "South India (Karnataka)",
    detail: "Oval-sided pointed-butt axes, stone querns, ragi & horse gram.",
    kind: "south",
    labelDx: -3.0,
    labelDy: 2.4,
    anchor: "end",
  },
  {
    id: "brahmagiri",
    name: "Brahmagiri",
    lon: 76.81,
    lat: 14.81,
    group: "South India (Karnataka)",
    detail: "Granite hill settlement yielding polished stone celts & grey/burnished pottery.",
    kind: "south",
    labelDx: 2.6,
    labelDy: 2.6,
    anchor: "start",
  },
  {
    id: "paiyampalli",
    name: "Paiyampalli",
    lon: 78.65,
    lat: 12.52,
    group: "South India (Tamil Nadu)",
    detail: "Important southern Neolithic site cultivating millets (ragi) & horse gram.",
    kind: "south",
    labelDx: 2.4,
    labelDy: 1.0,
    anchor: "start",
  },
];

export function NeolithicAtlasMap() {
  const [zoom, setZoom] = useState<"subcontinent" | "world">("subcontinent");
  const [selectedId, setSelectedId] = useState("mehrgarh");

  const selected = NEO_PINS.find((p) => p.id === selectedId) ?? NEO_PINS[0];
  const viewBox = zoom === "subcontinent" ? "664 146 122 104" : "0 0 1000 500";
  const scale = zoom === "subcontinent" ? 1 : 4.2;

  return (
    <section
      aria-label="Borderless World Map of Neolithic Cultures"
      className="flex h-full flex-col rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      <div className="mb-2 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
            <Globe2 className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
              Neolithic Cultures Atlas (ASI Map 1)
            </h3>
            <p className="text-[10px] text-[var(--color-ink-muted)]">
              3 regional groups — zoom out to trace West Asia (9000 BC) link
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[10px]">
          <button
            type="button"
            onClick={() => setZoom("subcontinent")}
            className={`rounded-md px-2 py-0.5 font-semibold ${
              zoom === "subcontinent" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-ink-muted)]"
            }`}
          >
            Subcontinent
          </button>
          <button
            type="button"
            onClick={() => setZoom("world")}
            className={`rounded-md px-2 py-0.5 font-semibold ${
              zoom === "world" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-ink-muted)]"
            }`}
          >
            World
          </button>
        </div>
      </div>

      <div className="relative flex min-h-[210px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-brand-light)]/55">
        <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)]/95 p-1 shadow-xs">
          <button type="button" onClick={() => setZoom("subcontinent")} aria-label="Zoom in" className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]">
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setZoom("world")} aria-label="Zoom out" className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]">
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setZoom("subcontinent")} aria-label="Reset" className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]">
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>

        <svg
          viewBox={viewBox}
          className="h-full w-full select-none transition-all duration-500 ease-out"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Borderless world map showing Indian Neolithic sites"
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
              d="M 608,162 Q 648,155 688,168"
              fill="none"
              stroke="var(--color-accent)"
              strokeWidth="1.6"
              strokeDasharray="4 3"
            >
              <animate attributeName="stroke-dashoffset" from="14" to="0" dur="1.4s" repeatCount="indefinite" />
            </path>
          )}
          {NEO_PINS.map((pin) => {
            const x = ((pin.lon + 180) / 360) * 1000;
            const y = ((90 - pin.lat) / 180) * 500;
            const active = pin.id === selected.id;
            const fill =
              pin.kind === "nw"
                ? "var(--color-accent)"
                : pin.kind === "ne"
                ? "var(--color-success)"
                : "var(--color-brand)";

            const lx = x + pin.labelDx * scale;
            const ly = y + pin.labelDy * scale;

            return (
              <g
                key={pin.id}
                onClick={() => setSelectedId(pin.id)}
                onMouseEnter={() => setSelectedId(pin.id)}
                className="cursor-pointer"
              >
                {active && <circle cx={x} cy={y} r={3.2 * scale} fill={fill} fillOpacity="0.22" />}
                <circle
                  cx={x}
                  cy={y}
                  r={(active ? 1.85 : 1.35) * scale}
                  fill={fill}
                  stroke="var(--color-surface)"
                  strokeWidth={0.45 * scale}
                />
                {zoom === "subcontinent" && (
                  <text
                    x={lx}
                    y={ly}
                    textAnchor={pin.anchor}
                    fill="var(--color-ink)"
                    fontSize={(active ? 2.55 : 2.05) * scale}
                    fontWeight={active ? "800" : "600"}
                  >
                    {pin.name}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 p-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
          {selected.group}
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

/* -------------------------------------------------------------------------- */
/* 3. Three Regional Stone Axe Shapes + Bone Tools SVG                        */
/* -------------------------------------------------------------------------- */

const AXE_GROUPS = [
  {
    id: "nw",
    label: "North-West",
    region: "Baluchistan & Kashmir",
    shape: "Rectangular axes with a curved cutting edge",
    note: "Found at Mehrgarh, Burzahom & Gufkral alongside bone tools.",
  },
  {
    id: "ne",
    label: "North-East",
    region: "Assam, Meghalaya, Vindhyas & Chirand",
    shape: "Polished axes with rectangular butt & shouldered hoes",
    note: "Ideal for clearing hilly forests & shifting/early rice cultivation.",
  },
  {
    id: "south",
    label: "South India",
    region: "South of Godavari (850+ sites)",
    shape: "Axes with oval sides and a pointed butt",
    note: "Used with stone querns & digging sticks weighted with 0.5–1 kg ring stones.",
  },
  {
    id: "bone",
    label: "Bone Tools",
    region: "Burzahom (Kashmir) & Chirand (Bihar)",
    shape: "Deer-antler harpoons, needles, awls & arrowheads",
    note: "Chirand relied heavily on deer antlers because stone was scarce in the river plains.",
  },
];

export function NeolithicAxeGroupsCard() {
  const [idx, setIdx] = useState(0);
  const active = AXE_GROUPS[idx];

  return (
    <section
      aria-label="Three Regional Neolithic Axe Groups and Bone Tools"
      className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4 lg:h-full"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
          <Hammer className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
            3 Regional Stone Axes &amp; Bone Tools
          </h3>
          <p className="text-[10px] text-[var(--color-ink-muted)]">
            Click each group to compare exact Neolithic tool shapes
          </p>
        </div>
      </div>

      <div className="flex min-h-[145px] flex-1 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-3">
        <svg
          viewBox="0 0 420 150"
          className="h-full max-h-[185px] w-full select-none lg:max-h-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={active.shape}
        >
          {active.id === "nw" && (
            <g>
              {/* Rectangular Axe with Curved Cutting Edge */}
              <path
                d="M 155,26 L 265,26 L 265,104 Q 210,128 155,104 Z"
                fill="var(--color-brand-light)"
                stroke="var(--color-brand)"
                strokeWidth="2.8"
              />
              <path d="M 158,100 Q 210,122 262,100" fill="none" stroke="var(--color-accent)" strokeWidth="2.5" />
              <text x="210" y="140" textAnchor="middle" fill="var(--color-ink)" fontSize="11.5" fontWeight="700">
                Rectangular Body + Curved Cutting Edge
              </text>
            </g>
          )}

          {active.id === "ne" && (
            <g>
              {/* Rectangular Butt Axe */}
              <rect x="78" y="28" width="84" height="86" rx="4" fill="var(--color-brand-light)" stroke="var(--color-brand)" strokeWidth="2.5" />
              <text x="120" y="138" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Rectangular Butt
              </text>

              {/* Shouldered Hoe */}
              <path
                d="M 278,24 L 314,24 L 314,54 L 344,54 L 344,114 L 248,114 L 248,54 L 278,54 Z"
                fill="var(--color-accent-light)"
                stroke="var(--color-accent)"
                strokeWidth="2.5"
              />
              <text x="296" y="138" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Shouldered Hoe
              </text>
            </g>
          )}

          {active.id === "south" && (
            <g>
              {/* Oval Sides & Pointed Butt */}
              <path
                d="M 210,18 C 248,46 254,88 236,112 Q 210,124 184,112 C 166,88 172,46 210,18 Z"
                fill="var(--color-brand-light)"
                stroke="var(--color-brand)"
                strokeWidth="2.8"
              />
              <circle cx="210" cy="20" r="3.5" fill="var(--color-accent)" />
              <text x="210" y="140" textAnchor="middle" fill="var(--color-ink)" fontSize="11.5" fontWeight="700">
                Oval Sides + Pointed Butt
              </text>
            </g>
          )}

          {active.id === "bone" && (
            <g>
              {/* Deer Antler Harpoon & Awl */}
              <path
                d="M 110,20 L 122,42 L 114,42 L 126,64 L 116,64 L 122,118 L 106,118 Z"
                fill="var(--color-accent-light)"
                stroke="var(--color-accent)"
                strokeWidth="2.2"
              />
              <text x="116" y="140" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Barbed Antler Point
              </text>

              <path
                d="M 290,18 L 302,116 L 284,116 Z"
                fill="var(--color-brand-light)"
                stroke="var(--color-brand)"
                strokeWidth="2.2"
              />
              <circle cx="293" cy="102" r="3.5" fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth="1.5" />
              <text x="293" y="140" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Bone Needle / Awl
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {AXE_GROUPS.map((g, i) => (
          <button
            key={g.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-bold transition ${
              i === idx
                ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                : "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-brand)]"
            }`}
          >
            {g.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/50 p-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
          {active.region}
        </p>
        <p className="mt-0.5 text-xs font-extrabold text-[var(--color-ink)] sm:text-sm">
          {active.shape}
        </p>
        <p className="mt-0.5 text-xs text-[var(--color-ink)]">{active.note}</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Dwellings, Burials & Farming Tech Interactive Card                      */
/* -------------------------------------------------------------------------- */

const LIFESTYLE_MODES = [
  {
    id: "pit",
    label: "Burzahom Pit",
    title: "Lakeside Pit-Dwelling & Dog-with-Master Burial",
    desc: "Kashmiri Neolithic settlers dug circular/oval living pits for shelter against cold, used coarse grey pottery, and uniquely buried domestic dogs alongside masters.",
  },
  {
    id: "ash",
    label: "Piklihal Ash Mound",
    title: "Seasonal Cowpen & Burnt Dung Ash Mounds",
    desc: "South Indian cattle-herders fenced seasonal camps with posts & stakes; accumulated dung was set afire before moving, creating stratified ash mounds.",
  },
  {
    id: "dig",
    label: "Ring-Stone Stick",
    title: "Digging Stick with 0.5–1 kg Ring Stone",
    desc: "Ground was broken with stone hoes, pointed celts, and wooden digging sticks weighted with bored ring stones (0.5 to 1 kg) to till soil for ragi, wheat & rice.",
  },
];

export function NeolithicLifestyleCard() {
  const [idx, setIdx] = useState(0);
  const active = LIFESTYLE_MODES[idx];

  return (
    <section
      aria-label="Neolithic Dwellings, Ash Mounds and Farming Tools"
      className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4 lg:h-full"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
          <Home className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
            Neolithic Living, Burials &amp; Farming Tech
          </h3>
          <p className="text-[10px] text-[var(--color-ink-muted)]">
            Switch between Pit-Dwelling, Ash Mound &amp; Ring-Stone Stick
          </p>
        </div>
      </div>

      <div className="flex min-h-[145px] flex-1 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-3">
        <svg
          viewBox="0 0 420 150"
          className="h-full max-h-[185px] w-full select-none lg:max-h-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={active.title}
        >
          {active.id === "pit" && (
            <g>
              {/* Ground line & dug pit */}
              <path d="M 20,62 L 115,62 L 130,126 L 290,126 L 305,62 L 400,62" fill="none" stroke="var(--color-brand)" strokeWidth="2.5" />
              <polygon points="105,62 210,16 315,62" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="2" />
              <text x="210" y="96" textAnchor="middle" fill="var(--color-brand)" fontSize="11" fontWeight="700">
                Dug Living Pit (2700 BC)
              </text>
              <text x="210" y="114" textAnchor="middle" fill="var(--color-accent)" fontSize="10" fontWeight="700">
                + Dog buried with master
              </text>
            </g>
          )}

          {active.id === "ash" && (
            <g>
              {/* Posts + Cowpen + Ash Mound */}
              <line x1="25" y1="126" x2="395" y2="126" stroke="var(--color-border-soft)" strokeWidth="2" />
              <line x1="88" y1="68" x2="88" y2="126" stroke="var(--color-brand)" strokeWidth="4" />
              <line x1="332" y1="68" x2="332" y2="126" stroke="var(--color-brand)" strokeWidth="4" />
              <path d="M 105,126 Q 210,36 315,126 Z" fill="var(--color-surface-warm)" stroke="var(--color-accent)" strokeWidth="2.5" />
              <text x="210" y="106" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="700">
                Burnt Cow-Dung Ash Mound
              </text>
              <text x="210" y="142" textAnchor="middle" fill="var(--color-brand)" fontSize="10" fontWeight="600">
                Piklihal &amp; Utnur (South India)
              </text>
            </g>
          )}

          {active.id === "dig" && (
            <g>
              {/* Wooden Digging Stick + Ring Stone */}
              <line x1="210" y1="14" x2="210" y2="132" stroke="var(--color-accent)" strokeWidth="7" strokeLinecap="round" />
              <ellipse cx="210" cy="88" rx="38" ry="16" fill="var(--color-brand-light)" stroke="var(--color-brand)" strokeWidth="3" />
              <text x="210" y="92" textAnchor="middle" fill="var(--color-brand)" fontSize="10" fontWeight="800">
                0.5–1 kg
              </text>
              <text x="325" y="92" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Ring Stone Weight
              </text>
              <text x="210" y="146" textAnchor="middle" fill="var(--color-ink-muted)" fontSize="10" fontWeight="600">
                Used to break soil for ragi, wheat &amp; rice
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {LIFESTYLE_MODES.map((m, i) => (
          <button
            key={m.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-bold transition ${
              i === idx
                ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                : "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-brand)]"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-accent)]/25 bg-[var(--color-accent-light)]/50 p-3">
        <h4 className="text-xs font-extrabold text-[var(--color-ink)] sm:text-sm">
          {active.title}
        </h4>
        <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-ink)]">
          {active.desc}
        </p>
      </div>
    </section>
  );
}
