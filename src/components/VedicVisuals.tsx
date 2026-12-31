"use client";

import { useState } from "react";
import { BookOpen, Crown, Flame, Globe2, RotateCcw, Sparkles, ZoomIn, ZoomOut } from "lucide-react";
import { WORLD_LAND_PATH } from "@/data/worldCoastline";

/* -------------------------------------------------------------------------- */
/* 1. Borderless Vedic Expansion Atlas (Maps 4, 5 & 6)                        */
/* -------------------------------------------------------------------------- */

interface VedicPin {
  id: string;
  name: string;
  lon: number;
  lat: number;
  era: string;
  detail: string;
  kind: "rig" | "pgw" | "ext";
  labelDx: number;
  labelDy: number;
  anchor: "start" | "end" | "middle";
}

const VEDIC_PINS: VedicPin[] = [
  {
    id: "boghazkoi",
    name: "Boghazkoi (Anatolia)",
    lon: 34.61,
    lat: 40.02,
    era: "14th c. BC Inscription",
    detail: "Hittite–Mitanni treaty invoking Indra, Mitra, Varuna & Nasatyas.",
    kind: "ext",
    labelDx: 0,
    labelDy: -6,
    anchor: "middle",
  },
  {
    id: "bmac",
    name: "BMAC (Margiana/Bactria)",
    lon: 62.18,
    lat: 37.66,
    era: "1900–1500 BC",
    detail: "Bactria–Margiana Archaeological Complex; soma twigs at Togolok-21 & horse.",
    kind: "ext",
    labelDx: 0,
    labelDy: -5,
    anchor: "middle",
  },
  {
    id: "swat",
    name: "Swat Valley",
    lon: 72.35,
    lat: 34.77,
    era: "Rig Vedic (1400 BC)",
    detail: "Gandhara grave culture: horse remains & post-cremation burials.",
    kind: "rig",
    labelDx: -2.2,
    labelDy: -1.8,
    anchor: "end",
  },
  {
    id: "pirak",
    name: "Pirak",
    lon: 67.85,
    lat: 29.45,
    era: "1700 BC",
    detail: "Earliest true horse remains in South Asia alongside Bactrian camel.",
    kind: "rig",
    labelDx: -2.2,
    labelDy: 1.0,
    anchor: "end",
  },
  {
    id: "parushni",
    name: "Parushni (Ravi)",
    lon: 73.5,
    lat: 31.3,
    era: "Rig Vedic",
    detail: "Battle of Ten Kings: Sudas (Bharatas) defeated 10 chiefs.",
    kind: "rig",
    labelDx: -2.2,
    labelDy: 0.6,
    anchor: "end",
  },
  {
    id: "bhagwanpura",
    name: "Bhagwanpura",
    lon: 76.95,
    lat: 30.05,
    era: "1600–1000 BC",
    detail: "Overlapping Late Harappan & pre-iron PGW layers + 13-room mud house + horse bones.",
    kind: "rig",
    labelDx: 2.2,
    labelDy: -1.6,
    anchor: "start",
  },
  {
    id: "hastinapur",
    name: "Hastinapur",
    lon: 78.02,
    lat: 29.17,
    era: "Later Vedic (900–500 BC)",
    detail: "Kuru capital; PGW, mud houses & 8th c. BC rice ('vrihi'); flooded.",
    kind: "pgw",
    labelDx: 2.2,
    labelDy: -0.6,
    anchor: "start",
  },
  {
    id: "atranjikhera",
    name: "Atranjikhera",
    lon: 78.73,
    lat: 27.7,
    era: "Later Vedic (PGW + Iron)",
    detail: "Iron weapons/implements & 8th c. BC rice cultivation in Upper Doab.",
    kind: "pgw",
    labelDx: 2.2,
    labelDy: 1.6,
    anchor: "start",
  },
  {
    id: "kaushambi",
    name: "Kaushambi",
    lon: 81.39,
    lat: 25.34,
    era: "Proto-urban (600–500 BC)",
    detail: "Kuru remnants moved here after Hastinapur floods; early town.",
    kind: "pgw",
    labelDx: -2.2,
    labelDy: 2.2,
    anchor: "end",
  },
  {
    id: "videha",
    name: "Videha / Koshala",
    lon: 85.4,
    lat: 26.2,
    era: "600–500 BC",
    detail: "Eastward Later Vedic expansion; Upanishads compiled in Panchala & Videha.",
    kind: "pgw",
    labelDx: 2.2,
    labelDy: 0.6,
    anchor: "start",
  },
];

export function VedicExpansionAtlasMap() {
  const [zoom, setZoom] = useState<"sapta" | "doab" | "world">("sapta");
  const [selectedId, setSelectedId] = useState("hastinapur");

  const selected = VEDIC_PINS.find((p) => p.id === selectedId) ?? VEDIC_PINS[0];
  const viewBox =
    zoom === "sapta"
      ? "668 144 128 84"
      : zoom === "doab"
      ? "700 156 76 54"
      : "535 100 265 140";
  const scale = zoom === "sapta" ? 1 : zoom === "doab" ? 0.65 : 2.1;

  return (
    <section
      aria-label="Vedic Expansion and PGW Atlas"
      className="flex h-full flex-col rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
            <Globe2 className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
              Vedic Expansion &amp; PGW Atlas (Maps 4–6)
            </h3>
            <p className="text-[10px] text-[var(--color-ink-muted)]">
              Sapta Sindhu (Rig) &rarr; Upper Doab PGW (Later) &rarr; Central Asia
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[10px]">
          {(
            [
              { id: "sapta", label: "Rig–Later" },
              { id: "doab", label: "PGW Doab" },
              { id: "world", label: "Eurasia" },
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
          <button type="button" onClick={() => setZoom("doab")} aria-label="Zoom in" className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]">
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setZoom("world")} aria-label="Zoom out" className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]">
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button type="button" onClick={() => setZoom("sapta")} aria-label="Reset" className="flex h-6 w-6 items-center justify-center rounded hover:bg-[var(--color-surface-warm)]">
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>

        <svg
          viewBox={viewBox}
          className="h-full w-full select-none transition-all duration-500 ease-out"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label="Borderless Vedic expansion map"
        >
          <path
            d={WORLD_LAND_PATH}
            fill="var(--color-paper)"
            stroke="var(--color-brand)"
            strokeOpacity="0.45"
            strokeWidth={0.35 * scale}
          />
          {/* Animated Aryan migration / eastward PGW path */}
          <path
            d="M 672,145 Q 705,156 720,170 T 737,178"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={0.85 * scale}
            strokeDasharray={`${2 * scale} ${1.3 * scale}`}
          >
            <animate attributeName="stroke-dashoffset" from={String(7 * scale)} to="0" dur="1.4s" repeatCount="indefinite" />
          </path>
          {VEDIC_PINS.map((pin) => {
            if (zoom !== "world" && pin.kind === "ext") return null;
            const x = ((pin.lon + 180) / 360) * 1000;
            const y = ((90 - pin.lat) / 180) * 500;
            const active = pin.id === selected.id;
            const fill =
              pin.kind === "rig"
                ? "var(--color-accent)"
                : pin.kind === "pgw"
                ? "var(--color-brand)"
                : "var(--color-success)";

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
          {selected.era}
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
/* 2. Spoked-Wheel Chariot, PGW & Shyama Ayas (Iron) Museum SVG               */
/* -------------------------------------------------------------------------- */

const MATERIAL_TABS = [
  {
    id: "chariot",
    label: "Spoked Chariot",
    title: "Horse-Drawn Spoked-Wheel Chariot (2300 BC+)",
    desc: "Aryans introduced light spoked-wheel chariots (Caucasus 2300 BC) & 'varman' coats of mail. 'Asva' (horse) appears 215 times in Rig Veda.",
  },
  {
    id: "pgw",
    label: "PGW Pottery",
    title: "Painted Grey Ware (~700 Upper Doab Sites)",
    desc: "Distinctive bowls & dishes of grey pottery painted with black geometric patterns, overlapping with Later Vedic texts (1000–500 BC).",
  },
  {
    id: "iron",
    label: "Shyama Ayas",
    title: "Iron Weapons & Implements (1000–700 BC)",
    desc: "Called 'shyama' or 'krishna ayas' (black metal). Enabled Upper Doab expansion (800 BC) & Eastern UP/Videha iron tools (700 BC).",
  },
];

export function VedicChariotAndPGWSVG() {
  const [idx, setIdx] = useState(0);
  const active = MATERIAL_TABS[idx];

  return (
    <section
      aria-label="Vedic Chariot, PGW Pottery and Iron"
      className="flex flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4 lg:h-full"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
          <Sparkles className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
            Vedic Material Culture (Museum SVG)
          </h3>
          <p className="text-[10px] text-[var(--color-ink-muted)]">
            Spoked Chariot &bull; Painted Grey Ware &bull; Shyama Ayas
          </p>
        </div>
      </div>

      <div className="flex min-h-[155px] flex-1 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2.5 sm:p-3">
        <svg
          viewBox="0 0 460 185"
          className="h-full max-h-[205px] w-full select-none lg:max-h-none"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={active.title}
        >
          <defs>
            <linearGradient id="wood-gold" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="60%" stopColor="#d97706" />
              <stop offset="100%" stopColor="#78350f" />
            </linearGradient>
            <radialGradient id="pgw-grey" cx="40%" cy="35%" r="70%">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="65%" stopColor="#64748b" />
              <stop offset="100%" stopColor="#334155" />
            </radialGradient>
            <linearGradient id="iron-blade" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#94a3b8" />
              <stop offset="50%" stopColor="#334155" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <filter id="ved-shadow" x="-15%" y="-15%" width="130%" height="140%">
              <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.16" />
            </filter>
          </defs>

          <rect x="8" y="8" width="444" height="169" rx="12" fill="var(--color-surface-warm)" fillOpacity="0.35" stroke="var(--color-border-soft)" strokeWidth="1" />
          <line x1="28" y1="148" x2="432" y2="148" stroke="var(--color-border-soft)" strokeWidth="1.5" strokeDasharray="4 3" />

          {active.id === "chariot" && (
            <g filter="url(#ved-shadow)">
              {/* Chariot body + 6-spoked wheel */}
              <path d="M 150,52 L 222,52 L 234,104 L 146,104 Z" fill="url(#wood-gold)" stroke="#78350f" strokeWidth="2" />
              <line x1="228" y1="98" x2="365" y2="88" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
              {/* Spoked Wheel */}
              <circle cx="190" cy="110" r="36" fill="none" stroke="url(#wood-gold)" strokeWidth="6" />
              <circle cx="190" cy="110" r="7" fill="#78350f" />
              {[0, 60, 120, 180, 240, 300].map((deg) => (
                <line
                  key={deg}
                  x1="190"
                  y1="110"
                  x2={190 + 34 * Math.cos((deg * Math.PI) / 180)}
                  y2={110 + 34 * Math.sin((deg * Math.PI) / 180)}
                  stroke="#92400e"
                  strokeWidth="2.4"
                />
              ))}
              {/* Stylized Horse silhouette */}
              <path d="M 320,86 C 325,60 342,46 364,44 L 382,58 L 368,66 L 368,118 L 358,118 L 358,92 L 332,92 L 332,118 L 322,118 Z" fill="var(--color-brand)" opacity="0.88" />
              <text x="230" y="168" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                6-Spoked Horse Chariot (Asva: 215x in Rig Veda)
              </text>
            </g>
          )}

          {active.id === "pgw" && (
            <g filter="url(#ved-shadow)">
              {/* PGW Bowl with black geometric strokes */}
              <ellipse cx="230" cy="142" rx="74" ry="8" fill="#000" fillOpacity="0.12" />
              <path d="M 135,54 C 142,116 176,138 230,138 C 284,138 318,116 325,54 Z" fill="url(#pgw-grey)" stroke="#1e293b" strokeWidth="2" />
              <ellipse cx="230" cy="54" rx="95" ry="13" fill="#94a3b8" stroke="#1e293b" strokeWidth="2" />
              {/* Painted geometric motifs */}
              <path d="M 164,84 Q 186,68 206,84 T 248,84 T 292,84" fill="none" stroke="#0f172a" strokeWidth="2.2" />
              <path d="M 176,104 L 194,116 L 212,104 L 230,116 L 248,104 L 266,116 L 284,104" fill="none" stroke="#0f172a" strokeWidth="1.8" />
              <text x="230" y="168" textAnchor="middle" fill="var(--color-ink)" fontSize="11" fontWeight="800">
                Painted Grey Ware Bowl (~700 Sites in Upper Doab)
              </text>
            </g>
          )}

          {active.id === "iron" && (
            <g filter="url(#ved-shadow)">
              {/* Iron Spearhead & Iron Axe */}
              <path d="M 145,22 L 168,78 L 154,78 L 154,138 L 136,138 L 136,78 L 122,78 Z" fill="url(#iron-blade)" stroke="#020617" strokeWidth="1.6" />
              <line x1="145" y1="24" x2="145" y2="136" stroke="#e2e8f0" strokeOpacity="0.5" strokeWidth="1.5" />
              <text x="145" y="166" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="800">
                Iron Spearhead
              </text>

              <rect x="310" y="26" width="12" height="114" rx="4" fill="url(#wood-gold)" />
              <path d="M 260,36 L 324,36 L 324,68 L 252,78 C 246,62 248,44 260,36 Z" fill="url(#iron-blade)" stroke="#020617" strokeWidth="1.6" />
              <text x="295" y="166" textAnchor="middle" fill="var(--color-ink)" fontSize="10.5" fontWeight="800">
                Iron Axe (Shyama Ayas)
              </text>
            </g>
          )}
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {MATERIAL_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-bold transition ${
              i === idx ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white" : "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/50 p-3">
        <h4 className="text-xs font-extrabold text-[var(--color-ink)] sm:text-sm">{active.title}</h4>
        <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-ink)]">{active.desc}</p>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Rig Vedic vs Later Vedic Polity & Society Comparison                    */
/* -------------------------------------------------------------------------- */

const COMPARE_TABS = [
  {
    id: "polity",
    label: "Polity & Assemblies",
    rig: "Elected Rajan • Sabha, Samiti, Vidatha, Gana (Women in Sabha & Vidatha) • Voluntary 'Bali' • No standing army",
    later: "Hereditary Kingship ('Rashtra/Rajya') • Vidatha VANISHED • Women barred from Sabha • 'Sangrihitri' tax collector • Rajasuya/Ashvamedha/Vajapeya",
  },
  {
    id: "economy",
    label: "Economy & Crops",
    rig: "Pastoral ('Go' 176x, 'Gavishthi' = war) • Barley ('Yava') • Copper/Bronze ('Ayas') • Mud settlements ('Pur')",
    later: "Settled Agriculture • Rice ('Vrihi') & Wheat • Iron ('Shyama/Krishna Ayas') • ~700 PGW sites • Proto-urban Hastinapur & Kaushambi",
  },
  {
    id: "society",
    label: "Varna & Family",
    rig: "Egalitarian tribal ('Jana' 275x) • Flexible occupation • Shudra only in Mandala X • Widow remarriage, no child marriage",
    later: "Rigid 4 Varnas • Upanayana & Gayatri denied to Shudras & women • Gotra exogamy • 4 Ashramas (3 clear)",
  },
];

export function VedicComparisonCard() {
  const [idx, setIdx] = useState(0);
  const active = COMPARE_TABS[idx];

  return (
    <section
      aria-label="Rig Vedic vs Later Vedic Comparison"
      className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      <div className="flex items-center gap-2">
        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
          <Crown className="h-4 w-4" />
        </span>
        <div>
          <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
            Rig Vedic vs Later Vedic Transition
          </h3>
          <p className="text-[10px] text-[var(--color-ink-muted)]">
            High-yield WBCS comparison across Polity, Economy &amp; Varna
          </p>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5">
        {COMPARE_TABS.map((t, i) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setIdx(i)}
            className={`rounded-lg border px-2 py-1.5 text-center text-[11px] font-bold transition ${
              i === idx ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white" : "border-[var(--color-border-soft)] bg-[var(--color-paper)] text-[var(--color-ink)]"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid flex-1 gap-2.5">
        <div className="flex flex-col justify-center rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)]/50 p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
            Early / Rig Vedic (1500 – 1000 BC)
          </p>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-[var(--color-ink)] sm:text-sm">
            {active.rig}
          </p>
        </div>

        <div className="flex flex-col justify-center rounded-xl border border-[var(--color-brand)]/30 bg-[var(--color-brand-light)]/50 p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
            Later Vedic (1000 – 500 BC)
          </p>
          <p className="mt-1 text-xs font-semibold leading-relaxed text-[var(--color-ink)] sm:text-sm">
            {active.later}
          </p>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Four Vedas & Rig vs Later Vedic Pantheon                                */
/* -------------------------------------------------------------------------- */

export function VedicGodsAndTextsSVG() {
  const [view, setView] = useState<"gods" | "texts">("gods");

  return (
    <section
      aria-label="Vedic Gods and Four Vedas"
      className="flex h-full flex-col justify-between gap-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
            {view === "gods" ? <Flame className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
          </span>
          <div>
            <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
              {view === "gods" ? "Vedic Pantheon Shift" : "4 Vedas, Brahmanas & Upanishads"}
            </h3>
            <p className="text-[10px] text-[var(--color-ink-muted)]">
              Toggle between Deities &amp; Sacred Literature
            </p>
          </div>
        </div>

        <div className="inline-flex rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[10px]">
          <button
            type="button"
            onClick={() => setView("gods")}
            className={`rounded-md px-2 py-0.5 font-semibold ${view === "gods" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-ink-muted)]"}`}
          >
            Gods
          </button>
          <button
            type="button"
            onClick={() => setView("texts")}
            className={`rounded-md px-2 py-0.5 font-semibold ${view === "texts" ? "bg-[var(--color-brand)] text-white" : "text-[var(--color-ink-muted)]"}`}
          >
            Texts
          </button>
        </div>
      </div>

      {view === "gods" ? (
        <div className="grid flex-1 gap-2 sm:grid-cols-2">
          <div className="rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-paper)] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
              Rig Vedic Gods (Nature)
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--color-ink)]">
              <li><strong>Indra (250 hymns):</strong> Purandara, rain &amp; warlord</li>
              <li><strong>Agni (200 hymns):</strong> Fire intermediary</li>
              <li><strong>Varuna:</strong> Water &amp; cosmic order (Rita)</li>
              <li><strong>Soma:</strong> Plants &amp; sacred drink</li>
              <li><strong>Aditi &amp; Usha:</strong> Dawn goddesses</li>
            </ul>
          </div>
          <div className="rounded-xl border border-[var(--color-brand)]/30 bg-[var(--color-paper)] p-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
              Later Vedic Gods (Ritual)
            </p>
            <ul className="mt-2 space-y-1.5 text-xs text-[var(--color-ink)]">
              <li><strong>Prajapati:</strong> Supreme creator (replaces Indra)</li>
              <li><strong>Rudra:</strong> God of animals</li>
              <li><strong>Vishnu:</strong> Preserver &amp; protector</li>
              <li><strong>Pushan:</strong> God of the Shudras</li>
              <li><strong>Upanishads (~600 BC):</strong> Atman = Brahma</li>
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid flex-1 gap-2 sm:grid-cols-2">
          {[
            { name: "Rig Veda (~1500 BC)", desc: "10 Mandalas (II–VII oldest); prayers to Indra, Agni, Varuna." },
            { name: "Sama Veda", desc: "Rig Vedic prayers set to musical tunes for chanting." },
            { name: "Yajur Veda", desc: "Hymns + sacrificial rituals reflecting social-political life." },
            { name: "Atharva Veda", desc: "Charms & spells (non-Aryan beliefs) to ward off evils/disease." },
          ].map((v) => (
            <div key={v.name} className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-3">
              <p className="text-xs font-extrabold text-[var(--color-brand)]">{v.name}</p>
              <p className="mt-1 text-xs leading-snug text-[var(--color-ink)]">{v.desc}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
