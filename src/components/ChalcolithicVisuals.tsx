"use client";

import { useState } from "react";
import { Compass, Flame, Globe2, Palette, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { WORLD_LAND_PATH } from "@/data/worldCoastline";

/* -------------------------------------------------------------------------- */
/* 1. Borderless Natural Earth Chalcolithic Sites Atlas (ASI Map 2)           */
/* -------------------------------------------------------------------------- */

interface ChalcoPin {
  id: string;
  name: string;
  lon: number;
  lat: number;
  culture: string;
  detail: string;
  kind: "west" | "malwa" | "jorwe" | "east" | "ocp";
  labelDx: number;
  labelDy: number;
  anchor: "start" | "end" | "middle";
}

const CHALCO_PINS: ChalcoPin[] = [
  {
    id: "jodhpura",
    name: "Jodhpura",
    lon: 76.08,
    lat: 27.64,
    culture: "OCP Culture (2000–1500 BC)",
    detail: "Haryana–Rajasthan border; thickest Ochre-Coloured Pottery deposit (1.1 m).",
    kind: "ocp",
    labelDx: 2.2,
    labelDy: -1.6,
    anchor: "start",
  },
  {
    id: "ganeshwar",
    name: "Ganeshwar",
    lon: 75.8,
    lat: 27.67,
    culture: "Pre-Harappan Khetri Belt (2800–2200 BC)",
    detail: "Sikar–Jhunjhunu; supplied copper arrowheads, celts & bangles to Harappa.",
    kind: "ocp",
    labelDx: -2.2,
    labelDy: -1.4,
    anchor: "end",
  },
  {
    id: "ahar",
    name: "Ahar (Tambavati)",
    lon: 73.71,
    lat: 24.58,
    culture: "Ahar–Banas (2100–1500 BC)",
    detail: "Smelted copper from outset, stone houses, virtually NO microliths.",
    kind: "west",
    labelDx: -2.2,
    labelDy: 0.6,
    anchor: "end",
  },
  {
    id: "gilund",
    name: "Gilund",
    lon: 74.26,
    lat: 25.02,
    culture: "Ahar–Banas (SE Rajasthan)",
    detail: "Regional center; stone blade industry & rare burnt bricks (~1500 BC).",
    kind: "west",
    labelDx: 2.2,
    labelDy: -1.2,
    anchor: "start",
  },
  {
    id: "kayatha",
    name: "Kayatha / Eran",
    lon: 76.02,
    lat: 23.26,
    culture: "Malwa / Kayatha (2000–1200 BC)",
    detail: "29 copper bangles & 2 unique axes in one Kayatha house; fortified settlements.",
    kind: "malwa",
    labelDx: 2.4,
    labelDy: -1.2,
    anchor: "start",
  },
  {
    id: "navdatoli",
    name: "Navdatoli",
    lon: 75.59,
    lat: 22.17,
    culture: "Malwa Culture (1700–1200 BC)",
    detail: "Narmada bank; yielded widest cereal variety in India (wheat, rice, bajra, pulses, ber).",
    kind: "malwa",
    labelDx: -2.4,
    labelDy: 0.4,
    anchor: "end",
  },
  {
    id: "gungeria",
    name: "Gungeria",
    lon: 80.22,
    lat: 22.02,
    culture: "Copper Hoard (MP)",
    detail: "Largest Copper Hoard in India: 424 copper tools/weapons + 102 thin silver sheets.",
    kind: "ocp",
    labelDx: 2.2,
    labelDy: 1.2,
    anchor: "start",
  },
  {
    id: "daimabad",
    name: "Daimabad",
    lon: 74.66,
    lat: 19.51,
    culture: "Jorwe Culture (1400–700 BC)",
    detail: "Largest Jorwe site (20 ha, ~4,000 people); mud fortification & heavy bronze goods.",
    kind: "jorwe",
    labelDx: -2.4,
    labelDy: -1.0,
    anchor: "end",
  },
  {
    id: "inamgaon",
    name: "Inamgaon",
    lon: 74.5,
    lat: 18.62,
    culture: "Jorwe Culture (Pune, MH)",
    detail: "100+ houses, moat, 5-room chief's house + granary, Mother Goddess & N–S urn burials.",
    kind: "jorwe",
    labelDx: -2.2,
    labelDy: 2.2,
    anchor: "end",
  },
  {
    id: "chirand",
    name: "Chirand",
    lon: 84.82,
    lat: 25.73,
    culture: "Mid-Gangetic (Bihar)",
    detail: "Black-and-Red Ware, post-holes, round houses & direct transition to Iron Age.",
    kind: "east",
    labelDx: 0,
    labelDy: -2.4,
    anchor: "middle",
  },
  {
    id: "pandu",
    name: "Pandu Rajar Dhibi",
    lon: 87.64,
    lat: 23.58,
    culture: "West Bengal (1500–700 BC)",
    detail: "Burdwan district; Black-and-Red Ware, rice & fish hooks (fish-and-rice diet).",
    kind: "east",
    labelDx: -2.4,
    labelDy: -1.4,
    anchor: "end",
  },
  {
    id: "mahishdal",
    name: "Mahishdal",
    lon: 87.7,
    lat: 23.72,
    culture: "West Bengal (1500–700 BC)",
    detail: "Birbhum district; key WB Chalcolithic site passing directly into Iron Age.",
    kind: "east",
    labelDx: 2.4,
    labelDy: 1.8,
    anchor: "start",
  },
];

export function ChalcolithicAtlasMap() {
  const [zoom, setZoom] = useState<"subcontinent" | "west" | "east">("subcontinent");
  const [selectedId, setSelectedId] = useState("pandu");

  const selected = CHALCO_PINS.find((p) => p.id === selectedId) ?? CHALCO_PINS[0];
  const viewBox =
    zoom === "subcontinent"
      ? "668 158 118 90"
      : zoom === "west"
      ? "680 166 56 46"
      : "718 164 62 46";
  const scale = zoom === "subcontinent" ? 1 : 0.56;

  return (
    <section
      aria-label="Borderless Chalcolithic Cultures Atlas"
      className="flex h-full flex-col rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
            <Globe2 className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
              Chalcolithic Cultures Atlas (ASI Map 2)
            </h3>
            <p className="text-[10px] text-[var(--color-ink-muted)]">
              Zoom into Malwa/Jorwe (West) or West Bengal/Bihar (East)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[10px]">
          {(
            [
              { id: "subcontinent", label: "All India" },
              { id: "west", label: "West/MP" },
              { id: "east", label: "WB/Bihar" },
            ] as const
          ).map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setZoom(z.id)}
              className={`rounded-md px-2 py-0.5 font-semibold ${
                zoom === z.id ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-ink-muted)]"
              }`}
            >
              {z.label}
            </button>
          ))}
        </div>
      </div>

      <div className="relative flex min-h-[210px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-brand-light)]/55">
        <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)]/95 p-1 shadow-xs">
          <button type="button" onClick={() => setZoom("west")} aria-label="Zoom West" className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]">
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setZoom("subcontinent")} aria-label="Zoom Out" className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]">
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
          aria-label="Borderless Chalcolithic sites map"
        >
          <path
            d={WORLD_LAND_PATH}
            fill="var(--color-paper)"
            stroke="var(--color-brand)"
            strokeOpacity="0.45"
            strokeWidth={0.35 * scale}
          />
          {CHALCO_PINS.map((pin) => {
            const x = ((pin.lon + 180) / 360) * 1000;
            const y = ((90 - pin.lat) / 180) * 500;
            const active = pin.id === selected.id;
            const fill =
              pin.kind === "east"
                ? "var(--color-success)"
                : pin.kind === "jorwe" || pin.kind === "malwa"
                ? "var(--color-accent)"
                : "var(--color-brand)";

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
                <text
                  x={x + pin.labelDx * scale}
                  y={y + pin.labelDy * scale}
                  textAnchor={pin.anchor}
                  fill="var(--color-ink)"
                  fontSize={(active ? 2.45 : 1.95) * scale}
                  fontWeight={active ? "800" : "600"}
                >
                  {pin.name}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 p-3">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
          {selected.culture}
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
/* 2. Pottery & Copper Hoard Artefacts Interactive SVG                        */
/* -------------------------------------------------------------------------- */

const ARTEFACT_ITEMS = [
  {
    id: "brw",
    label: "Black-and-Red Ware",
    title: "Wheel-Thrown Black-and-Red Ware (~2000 BC)",
    desc: "Chalcolithic people were the FIRST to use painted pottery. Wheel-thrown and painted with white linear designs across Rajasthan, MP, Maharashtra, Bihar & WB.",
  },
  {
    id: "malwa",
    label: "Spouted & Stand",
    title: "Malwa-ware, Channel-Spouted Pots & Dishes-on-Stand",
    desc: "Malwa-ware is the richest among Chalcolithic ceramics. People in Maharashtra, MP & Bihar also used lota, thali, channel-spouted pots & bowls-on-stand.",
  },
  {
    id: "hoard",
    label: "Copper Hoards",
    title: "Antennae Swords, Harpoons & Anthropomorphic Figures",
    desc: "Over 80 copper hoards found from WB/Odisha to Gujarat/Haryana (largest at Gungeria, MP: 424 copper + 102 silver). Linked in western UP with OCP (2000–1500 BC).",
  },
];

export function ChalcolithicPotteryAndHoardCard() {
  const [idx, setIdx] = useState(0);
  const active = ARTEFACT_ITEMS[idx];

  return (
    <section
      aria-label="Chalcolithic Pottery and Copper Hoards"
      className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4 lg:h-full"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
          <Palette className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
            Painted Pottery &amp; Copper Hoards (SVG)
          </h3>
          <p className="text-[10px] text-[var(--color-ink-muted)]">
            First painted ceramics &amp; specialized copper metallurgy
          </p>
        </div>
      </div>

      <div className="flex min-h-[155px] flex-1 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2.5 sm:p-3">
        <svg
          viewBox="0 0 460 190"
          className="h-full max-h-[210px] w-full select-none lg:max-h-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={active.title}
        >
          <defs>
            <linearGradient id="brw-rim" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <radialGradient id="brw-body" cx="38%" cy="35%" r="68%">
              <stop offset="0%" stopColor="#ea580c" />
              <stop offset="65%" stopColor="#b85d19" />
              <stop offset="100%" stopColor="#7c2d12" />
            </radialGradient>
            <linearGradient id="terracotta" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fed7aa" />
              <stop offset="55%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#9a3412" />
            </linearGradient>
            <linearGradient id="copper-sheen" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fdba74" />
              <stop offset="45%" stopColor="#c2410c" />
              <stop offset="100%" stopColor="#7c2d12" />
            </linearGradient>
            <filter id="soft-shadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="3.5" floodOpacity="0.16" />
            </filter>
          </defs>

          {/* Subtle museum grid backdrop */}
          <rect x="8" y="8" width="444" height="174" rx="12" fill="var(--color-surface-warm)" fillOpacity="0.35" stroke="var(--color-border-soft)" strokeWidth="1" />
          <line x1="28" y1="152" x2="432" y2="152" stroke="var(--color-border-soft)" strokeWidth="1.5" strokeDasharray="4 3" />

          {active.id === "brw" && (
            <g filter="url(#soft-shadow)">
              {/* Ground shadow */}
              <ellipse cx="230" cy="146" rx="68" ry="8" fill="#000000" fillOpacity="0.12" />
              {/* Black interior & inverted-firing rim */}
              <ellipse cx="230" cy="40" rx="54" ry="11" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
              <path d="M 176,40 C 178,56 184,66 188,74 L 272,74 C 276,66 282,56 284,40 Z" fill="url(#brw-rim)" />
              {/* Red wheel-thrown body */}
              <path d="M 188,74 C 142,96 154,142 230,145 C 306,142 318,96 272,74 Z" fill="url(#brw-body)" />
              {/* White linear geometric Chalcolithic paintings */}
              <path d="M 182,54 L 198,46 L 214,54 L 230,46 L 246,54 L 262,46 L 278,54" fill="none" stroke="#f8fafc" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 174,88 Q 230,98 286,88" fill="none" stroke="#f8fafc" strokeWidth="1.6" strokeDasharray="6 4" />
              <path d="M 168,104 L 184,114 L 200,104 L 216,114 L 230,104 L 244,114 L 260,104 L 276,114 L 292,104" fill="none" stroke="#fde68a" strokeWidth="1.8" />
              {/* Callout badges */}
              <line x1="286" y1="50" x2="338" y2="38" stroke="var(--color-brand)" strokeWidth="1.2" />
              <text x="342" y="41" fill="var(--color-ink)" fontSize="9.5" fontWeight="700">Black Inverted Rim</text>
              <line x1="294" y1="104" x2="340" y2="104" stroke="var(--color-accent)" strokeWidth="1.2" />
              <text x="344" y="107" fill="var(--color-ink)" fontSize="9.5" fontWeight="700">White Linear Paint</text>
              <text x="230" y="170" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                Wheel-Thrown Black-and-Red Ware (~2000 BC)
              </text>
            </g>
          )}

          {active.id === "malwa" && (
            <g filter="url(#soft-shadow)">
              {/* Channel-Spouted Pot */}
              <ellipse cx="135" cy="142" rx="46" ry="6" fill="#000" fillOpacity="0.1" />
              <path d="M 102,60 C 80,90 92,138 135,140 C 178,138 190,90 168,60 Z" fill="url(#terracotta)" stroke="#7c2d12" strokeWidth="1.5" />
              <ellipse cx="135" cy="60" rx="33" ry="8" fill="#9a3412" />
              <path d="M 164,68 L 208,42 L 214,50 L 172,78" fill="url(#terracotta)" stroke="#7c2d12" strokeWidth="1.4" />
              <path d="M 96,94 L 112,86 L 128,94 L 144,86 L 160,94 L 174,88" fill="none" stroke="#451a03" strokeWidth="1.8" />
              <text x="142" y="170" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="800">
                Channel-Spouted Vessel
              </text>

              {/* Dish-on-Stand */}
              <ellipse cx="325" cy="142" rx="48" ry="6" fill="#000" fillOpacity="0.1" />
              <path d="M 262,54 L 388,54 L 368,78 L 282,78 Z" fill="url(#terracotta)" stroke="#7c2d12" strokeWidth="1.5" />
              <ellipse cx="325" cy="54" rx="63" ry="9" fill="#fed7aa" stroke="#7c2d12" strokeWidth="1.4" />
              <path d="M 314,78 L 336,78 L 339,124 L 311,124 Z" fill="url(#terracotta)" stroke="#7c2d12" strokeWidth="1.4" />
              <path d="M 284,140 L 366,140 L 342,124 L 308,124 Z" fill="url(#terracotta)" stroke="#7c2d12" strokeWidth="1.4" />
              <text x="325" y="170" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="800">
                Malwa Dish-on-Stand
              </text>
            </g>
          )}

          {active.id === "hoard" && (
            <g filter="url(#soft-shadow)">
              {/* Antennae Sword */}
              <path d="M 102,24 L 108,112 L 96,112 Z" fill="url(#copper-sheen)" stroke="#7c2d12" strokeWidth="1.3" />
              <rect x="97" y="112" width="10" height="16" rx="2" fill="#7c2d12" />
              <path d="M 80,140 C 86,124 118,124 124,140" fill="none" stroke="url(#copper-sheen)" strokeWidth="4" strokeLinecap="round" />
              <circle cx="80" cy="140" r="3" fill="#c2410c" />
              <circle cx="124" cy="140" r="3" fill="#c2410c" />
              <text x="102" y="170" textAnchor="middle" fill="var(--color-ink)" fontSize="10" fontWeight="800">
                Antennae Sword
              </text>

              {/* Barbed Copper Harpoon */}
              <path
                d="M 230,22 L 244,46 L 234,46 L 246,68 L 234,68 L 248,90 L 234,90 L 234,136 L 226,136 L 226,90 L 212,90 L 226,68 L 214,68 L 226,46 L 216,46 Z"
                fill="url(#copper-sheen)"
                stroke="#7c2d12"
                strokeWidth="1.3"
              />
              <circle cx="230" cy="128" r="3" fill="#fef3c7" />
              <text x="230" y="170" textAnchor="middle" fill="var(--color-ink)" fontSize="10" fontWeight="800">
                Barbed Harpoon
              </text>

              {/* Anthropomorphic Copper Figure */}
              <path
                d="M 355,26 C 366,26 372,34 372,44 C 372,52 367,56 362,58 L 388,72 C 396,76 394,86 384,82 L 365,74 L 365,102 L 382,138 C 384,144 374,146 370,138 L 355,108 L 340,138 C 336,146 326,144 328,138 L 345,102 L 345,74 L 326,82 C 316,86 314,76 322,72 L 348,58 C 343,56 338,52 338,44 C 338,34 344,26 355,26 Z"
                fill="url(#copper-sheen)"
                stroke="#7c2d12"
                strokeWidth="1.5"
              />
              <text x="355" y="170" textAnchor="middle" fill="var(--color-ink)" fontSize="10" fontWeight="800">
                Anthropomorphic Fig.
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {ARTEFACT_ITEMS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-bold transition ${
              i === idx
                ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                : "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-brand)]"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/50 p-3">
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

/* -------------------------------------------------------------------------- */
/* 3. Regional Burial Orientations & Inamgaon Hierarchy Card                  */
/* -------------------------------------------------------------------------- */

const BURIAL_ZONES = [
  {
    id: "mh",
    label: "Maharashtra (N–S)",
    title: "Urn Burials Beneath House Floor (North-to-South)",
    desc: "Dead were buried in urns under the floor of their own house in N–S position (no separate cemetery). Pots & copper goods placed for the next world. Many child graves show high infant mortality.",
  },
  {
    id: "south",
    label: "South India (E–W)",
    title: "East-to-West Extended Burial",
    desc: "In southern India, Neolithic–Chalcolithic settlers placed the dead in the east-to-west orientation, later transitioning into Iron Age Megalithic cultures.",
  },
  {
    id: "east",
    label: "East India (Fractional)",
    title: "Fractional Burial + Direct Iron Transition",
    desc: "In Bihar (Chirand) & West Bengal (Pandu Rajar Dhibi, Mahishdal), fractional burials prevailed alongside post-hole round huts—passing directly into Iron without any gap.",
  },
];

export function ChalcolithicBurialAndSocietyCard() {
  const [idx, setIdx] = useState(0);
  const active = BURIAL_ZONES[idx];

  return (
    <section
      aria-label="Chalcolithic Burial Orientations and Social Hierarchy"
      className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4 lg:h-full"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
          <Compass className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
            Burial Orientations &amp; Chief&apos;s Hierarchy
          </h3>
          <p className="text-[10px] text-[var(--color-ink-muted)]">
            Compare Maharashtra, South India &amp; Eastern India customs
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
          {active.id === "mh" && (
            <g>
              {/* House outline + N-S Urns */}
              <rect x="70" y="24" width="280" height="96" rx="8" fill="var(--color-surface)" stroke="var(--color-brand)" strokeWidth="2" strokeDasharray="5 3" />
              <text x="210" y="42" textAnchor="middle" fill="var(--color-brand)" fontSize="10.5" fontWeight="700">
                House Floor (No Separate Cemetery)
              </text>
              {/* N -> S arrow */}
              <line x1="210" y1="54" x2="210" y2="108" stroke="var(--color-accent)" strokeWidth="3" />
              <polygon points="210,114 205,104 215,104" fill="var(--color-accent)" />
              <text x="195" y="64" textAnchor="end" fill="var(--color-accent)" fontSize="11" fontWeight="800">N</text>
              <text x="195" y="108" textAnchor="end" fill="var(--color-accent)" fontSize="11" fontWeight="800">S</text>
              <ellipse cx="240" cy="82" rx="18" ry="12" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="2" />
              <text x="266" y="86" fill="var(--color-ink)" fontSize="10" fontWeight="700">Urn Burial</text>
              <text x="210" y="140" textAnchor="middle" fill="var(--color-ink-muted)" fontSize="10" fontWeight="600">
                Inamgaon: 5-room chief&apos;s house at center
              </text>
            </g>
          )}

          {active.id === "south" && (
            <g>
              <line x1="90" y1="75" x2="330" y2="75" stroke="var(--color-brand)" strokeWidth="4" />
              <polygon points="338,75 326,69 326,81" fill="var(--color-brand)" />
              <text x="76" y="79" textAnchor="end" fill="var(--color-accent)" fontSize="12" fontWeight="800">EAST</text>
              <text x="346" y="79" textAnchor="start" fill="var(--color-accent)" fontSize="12" fontWeight="800">WEST</text>
              <text x="210" y="122" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="700">
                East-to-West Complete Burial (South India)
              </text>
            </g>
          )}

          {active.id === "east" && (
            <g>
              <circle cx="145" cy="70" r="28" fill="var(--color-success-light)" stroke="var(--color-success)" strokeWidth="2.5" strokeDasharray="4 3" />
              <text x="145" y="74" textAnchor="middle" fill="var(--color-success)" fontSize="10.5" fontWeight="700">
                Round Hut
              </text>
              <path d="M 195,70 L 245,70" stroke="var(--color-brand)" strokeWidth="2.5" />
              <polygon points="252,70 242,65 242,75" fill="var(--color-brand)" />
              <rect x="260" y="46" width="110" height="48" rx="8" fill="var(--color-brand-light)" stroke="var(--color-brand)" strokeWidth="2" />
              <text x="315" y="68" textAnchor="middle" fill="var(--color-brand)" fontSize="10.5" fontWeight="700">
                Direct Iron Age
              </text>
              <text x="315" y="83" textAnchor="middle" fill="var(--color-ink-muted)" fontSize="9.5">
                (No gap in WB/Bihar)
              </text>
              <text x="210" y="132" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Fractional Burial + Fish &amp; Rice Diet
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {BURIAL_ZONES.map((z, i) => (
          <button
            key={z.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-bold transition ${
              i === idx
                ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white"
                : "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-brand)]"
            }`}
          >
            {z.label}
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

/* -------------------------------------------------------------------------- */
/* 4. Four Great Limitations Visual Summary                                   */
/* -------------------------------------------------------------------------- */

const LIMITATION_ITEMS = [
  {
    id: "dairy",
    tab: "1. No Dairy",
    title: "No Milk / Dairy Utilization",
    detail:
      "Cattle, sheep & goats were tethered in courtyards and slaughtered for meat—not milked for dairy (similar to the Gonds of Bastar).",
  },
  {
    id: "plough",
    tab: "2. No Plough",
    title: "Neither Hoe Nor Plough Found",
    detail:
      "Only perforated stone discs tied to digging sticks (jhum). Could not till hard black clayey soil of central/western India.",
  },
  {
    id: "infant",
    tab: "3. Infant Mortality",
    title: "Very High Infant Mortality",
    detail:
      "Large numbers of child burials in western Maharashtra point to poor nutrition, lack of medical knowledge & epidemics.",
  },
  {
    id: "bronze",
    tab: "4. No Bronze",
    title: "Unaware of Tin + Copper = Bronze",
    detail:
      "Pure copper was scarce and pliant. Without bronze metallurgy, writing, or surplus, Chalcolithic stayed rural (unlike Harappa).",
  },
];

export function ChalcolithicLimitationsCard() {
  const [idx, setIdx] = useState(0);
  const active = LIMITATION_ITEMS[idx];

  return (
    <section
      aria-label="Four Great Limitations of Chalcolithic Cultures"
      className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4 lg:h-full"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-danger-light)] text-[var(--color-danger)]">
          <Flame className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
            Why Chalcolithic Stayed Rural (Interactive SVG)
          </h3>
          <p className="text-[10px] text-[var(--color-ink-muted)]">
            4 structural limits keeping villages from urbanizing
          </p>
        </div>
      </div>

      {/* Graphical SVG Canvas */}
      <div className="flex min-h-[145px] flex-1 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-3">
        <svg
          viewBox="0 0 420 150"
          className="h-full max-h-[185px] w-full select-none lg:max-h-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={active.title}
        >
          {active.id === "dairy" && (
            <g>
              {/* Meat vs Crossed Milk Pail */}
              <rect x="65" y="34" width="115" height="68" rx="10" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="2" />
              <text x="122" y="66" textAnchor="middle" fill="var(--color-accent)" fontSize="13" fontWeight="800">Meat Only</text>
              <text x="122" y="84" textAnchor="middle" fill="var(--color-ink-muted)" fontSize="9.5">Slaughtered</text>

              <rect x="240" y="34" width="115" height="68" rx="10" fill="var(--color-danger-light)" stroke="var(--color-danger)" strokeWidth="2" strokeDasharray="4 3" />
              <text x="297" y="66" textAnchor="middle" fill="var(--color-danger)" fontSize="13" fontWeight="800">No Milk</text>
              <line x1="255" y1="42" x2="340" y2="94" stroke="var(--color-danger)" strokeWidth="2.5" opacity="0.6" />
              <text x="210" y="132" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Did not milk cattle (like Gonds of Bastar)
              </text>
            </g>
          )}

          {active.id === "plough" && (
            <g>
              {/* Hard Black Soil layer + digging stick */}
              <rect x="45" y="92" width="330" height="32" rx="4" fill="#334155" />
              <text x="210" y="112" textAnchor="middle" fill="#f8fafc" fontSize="10.5" fontWeight="700">
                Hard Black Clayey Soil (Needs Iron Plough)
              </text>
              <line x1="165" y1="22" x2="198" y2="92" stroke="var(--color-accent)" strokeWidth="6" strokeLinecap="round" />
              <ellipse cx="182" cy="56" rx="22" ry="9" fill="var(--color-brand-light)" stroke="var(--color-brand)" strokeWidth="2.5" />
              <text x="275" y="54" textAnchor="middle" fill="var(--color-danger)" fontSize="11" fontWeight="800">
                Digging Stick Only!
              </text>
              <text x="275" y="70" textAnchor="middle" fill="var(--color-ink-muted)" fontSize="9.5">
                No Hoe • No Plough
              </text>
            </g>
          )}

          {active.id === "infant" && (
            <g>
              {/* Child urns & downward curve */}
              <ellipse cx="115" cy="72" rx="24" ry="18" fill="var(--color-danger-light)" stroke="var(--color-danger)" strokeWidth="2.5" />
              <text x="115" y="76" textAnchor="middle" fill="var(--color-danger)" fontSize="10" fontWeight="800">Child Urns</text>
              <path d="M 175,46 L 245,46 L 245,96 L 340,96" fill="none" stroke="var(--color-danger)" strokeWidth="3" />
              <polygon points="348,96 336,90 336,102" fill="var(--color-danger)" />
              <text x="270" y="38" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Malnutrition &amp; Epidemics
              </text>
              <text x="210" y="134" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                High Infant Mortality in W. Maharashtra
              </text>
            </g>
          )}

          {active.id === "bronze" && (
            <g>
              {/* Cu + ? != Bronze */}
              <circle cx="95" cy="64" r="24" fill="var(--color-accent-light)" stroke="var(--color-accent)" strokeWidth="2.5" />
              <text x="95" y="68" textAnchor="middle" fill="var(--color-accent)" fontSize="12" fontWeight="800">Cu (Soft)</text>
              <text x="148" y="69" textAnchor="middle" fill="var(--color-ink)" fontSize="16" fontWeight="800">+</text>
              <circle cx="200" cy="64" r="24" fill="var(--color-danger-light)" stroke="var(--color-danger)" strokeWidth="2" strokeDasharray="4 3" />
              <text x="200" y="68" textAnchor="middle" fill="var(--color-danger)" fontSize="11" fontWeight="800">No Tin</text>
              <text x="255" y="69" textAnchor="middle" fill="var(--color-danger)" fontSize="16" fontWeight="800">&ne;</text>
              <rect x="282" y="40" width="96" height="48" rx="8" fill="var(--color-surface-warm)" stroke="var(--color-border-soft)" strokeWidth="2" />
              <text x="330" y="62" textAnchor="middle" fill="var(--color-ink-muted)" fontSize="10.5" fontWeight="700">No Bronze</text>
              <text x="330" y="76" textAnchor="middle" fill="var(--color-ink-muted)" fontSize="9.5">No Cities/Script</text>
              <text x="210" y="132" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="700">
                Could not mix Tin + Copper like Harappans
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
        {LIMITATION_ITEMS.map((item, i) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-bold transition ${
              i === idx
                ? "border-[var(--color-danger)] bg-[var(--color-danger)] text-white"
                : "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)] hover:border-[var(--color-danger)]"
            }`}
          >
            {item.tab}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-danger)]/25 bg-[var(--color-danger-light)]/45 p-3">
        <h4 className="text-xs font-extrabold text-[var(--color-danger)] sm:text-sm">
          {active.title}
        </h4>
        <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-ink)]">
          {active.detail}
        </p>
      </div>
    </section>
  );
}
