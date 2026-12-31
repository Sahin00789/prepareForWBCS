"use client";

import { useState } from "react";
import { Globe2, RotateCcw, ZoomIn, ZoomOut } from "lucide-react";
import { WORLD_LAND_PATH } from "@/data/worldCoastline";

interface GeoPin {
  id: string;
  name: string;
  lon: number;
  lat: number;
  region: string;
  river?: string;
  detail: string;
  kind: "major" | "boundary" | "trade";
  labelDx?: number;
  labelDy?: number;
}

// Project real (lon, lat) -> 1000x500 Equirectangular SVG coordinates
function project(lon: number, lat: number): [number, number] {
  return [((lon + 180) / 360) * 1000, ((90 - lat) / 180) * 500];
}

const ATLAS_PINS: GeoPin[] = [
  {
    id: "manda",
    name: "Manda",
    lon: 74.68,
    lat: 32.91,
    region: "Northern Extent (J&K)",
    river: "Chenab",
    detail: "Northernmost Harappan site on the right bank of river Chenab.",
    kind: "boundary",
    labelDy: -1.4,
  },
  {
    id: "harappa",
    name: "Harappa",
    lon: 72.87,
    lat: 30.63,
    region: "Punjab Plains",
    river: "Ravi",
    detail: "First site excavated (1921, Daya Ram Sahni). 6 granaries in a row & R-37 cemetery.",
    kind: "major",
    labelDx: -1.8,
    labelDy: 0.4,
  },
  {
    id: "rakhigarhi",
    name: "Rakhigarhi",
    lon: 76.11,
    lat: 29.29,
    region: "Haryana Plains",
    river: "Ghaggar / Drishadvati",
    detail: "Largest known Harappan site in the Indian subcontinent.",
    kind: "major",
    labelDx: 1.6,
    labelDy: -1.2,
  },
  {
    id: "kalibangan",
    name: "Kalibangan",
    lon: 74.13,
    lat: 29.47,
    region: "Northern Rajasthan",
    river: "Ghaggar",
    detail: "Earliest ploughed agricultural field, fire altars & camel bones.",
    kind: "major",
    labelDx: -1.8,
    labelDy: 1.6,
  },
  {
    id: "alamgirpur",
    name: "Alamgirpur",
    lon: 77.49,
    lat: 29.01,
    region: "Eastern Extent (Western UP)",
    river: "Hindon",
    detail: "Easternmost Harappan site — cotton cloth impression on pottery.",
    kind: "boundary",
    labelDx: 1.8,
    labelDy: 1.4,
  },
  {
    id: "mohenjo",
    name: "Mohenjo-daro",
    lon: 68.14,
    lat: 27.32,
    region: "Sindh Plains",
    river: "Indus",
    detail: "Excavated 1922 (R.D. Banerjee). Great Bath, Great Granary, Dancing Girl & Pashupati seal.",
    kind: "major",
    labelDx: -1.8,
    labelDy: -0.6,
  },
  {
    id: "sutkagendor",
    name: "Sutkagendor",
    lon: 62.13,
    lat: 25.51,
    region: "Western Extent (Makran Coast)",
    river: "Dasht",
    detail: "Westernmost coastal trading outpost linking the Indus to the Persian Gulf.",
    kind: "boundary",
    labelDy: 2.2,
  },
  {
    id: "dholavira",
    name: "Dholavira",
    lon: 70.21,
    lat: 23.89,
    region: "Rann of Kutch",
    river: "Luni basin",
    detail: "Unique 3-part city plan, giant water reservoirs & UNESCO World Heritage Site (2021).",
    kind: "major",
    labelDx: -1.6,
    labelDy: -1.0,
  },
  {
    id: "lothal",
    name: "Lothal",
    lon: 72.25,
    lat: 22.52,
    region: "Gulf of Cambay",
    river: "Bhogavo",
    detail: "Artificial tidal dockyard, bead-making workshop, rice husk & double burial.",
    kind: "major",
    labelDx: 1.6,
    labelDy: 0.4,
  },
  {
    id: "daimabad",
    name: "Daimabad",
    lon: 74.66,
    lat: 19.51,
    region: "Southern Extent (Deccan)",
    river: "Pravara",
    detail: "Southernmost Late Harappan site; famous bronze chariot & animal hoard.",
    kind: "boundary",
    labelDx: 1.5,
    labelDy: 0.8,
  },
  {
    id: "magan",
    name: "Magan (Oman)",
    lon: 58.54,
    lat: 23.61,
    region: "Arabian Peninsula Coast",
    detail: "Key copper supplier & maritime waypoint along the Harappan–Mesopotamian sea route.",
    kind: "trade",
    labelDy: 2.2,
  },
  {
    id: "dilmun",
    name: "Dilmun (Bahrain)",
    lon: 50.55,
    lat: 26.22,
    region: "Persian Gulf",
    detail: "Major intermediary trading port between Mesopotamia and the Indus Valley.",
    kind: "trade",
    labelDy: -1.5,
  },
  {
    id: "ur",
    name: "Ur (Mesopotamia)",
    lon: 46.1,
    lat: 30.96,
    region: "Tigris–Euphrates Valley",
    detail: "Cuneiform texts here called the Indus region 'Meluha'. Harappan seals found at Ur & Susa.",
    kind: "trade",
    labelDy: -1.5,
  },
];

type ZoomLevel = "indus" | "india" | "corridor" | "world";

const ZOOM_CONFIG: Record<
  ZoomLevel,
  { label: string; viewBox: string; width: number }
> = {
  indus: { label: "Indus Basin", viewBox: "666 156 54 44", width: 54 },
  india: { label: "Indian Subcontinent", viewBox: "664 146 108 90", width: 108 },
  corridor: { label: "Trade Route", viewBox: "612 146 160 90", width: 160 },
  world: { label: "Full World", viewBox: "0 0 1000 500", width: 1000 },
};

const ZOOM_ORDER: ZoomLevel[] = ["world", "corridor", "india", "indus"];

export function GeoAtlasMap() {
  const [zoom, setZoom] = useState<ZoomLevel>("india");
  const [selectedId, setSelectedId] = useState<string>("mohenjo");

  const selectedPin =
    ATLAS_PINS.find((p) => p.id === selectedId) ?? ATLAS_PINS[0];

  const zoomCfg = ZOOM_CONFIG[zoom];
  // Scale markers & labels proportionally to current viewBox width
  const scale = zoomCfg.width / 108;

  const handleZoomIn = () => {
    const idx = ZOOM_ORDER.indexOf(zoom);
    if (idx < ZOOM_ORDER.length - 1) setZoom(ZOOM_ORDER[idx + 1]);
  };

  const handleZoomOut = () => {
    const idx = ZOOM_ORDER.indexOf(zoom);
    if (idx > 0) setZoom(ZOOM_ORDER[idx - 1]);
  };

  const [urX, urY] = project(46.1, 30.96);
  const [dilX, dilY] = project(50.55, 26.22);
  const [magX, magY] = project(58.54, 23.61);
  const [lotX, lotY] = project(72.25, 22.52);

  return (
    <section
      aria-label="Accurate Borderless World Map cropped to Indian Subcontinent"
      className="flex h-full flex-col rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      {/* Header + Zoom Presets */}
      <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
            <Globe2 className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-xs font-bold text-[var(--color-ink)] sm:text-sm">
              Accurate Borderless World Atlas
            </h3>
            <p className="text-[10px] text-[var(--color-ink-muted)] sm:text-[11px]">
              Cropped to Indian Subcontinent • Zoom out for Mesopotamia trade
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[10px] sm:text-[11px]">
          {(["india", "corridor", "world"] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              onClick={() => setZoom(lvl)}
              className={`rounded-md px-2 py-1 font-semibold transition ${
                zoom === lvl
                  ? "bg-[var(--color-brand)] text-white"
                  : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {lvl === "india"
                ? "Subcontinent"
                : lvl === "corridor"
                ? "Trade"
                : "World"}
            </button>
          ))}
        </div>
      </div>

      {/* World Map Canvas (Natural Earth 110m borderless coastline) */}
      <div className="relative flex min-h-[220px] flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-brand-light)]/55">
        <div className="absolute right-2 top-2 z-10 flex items-center gap-1 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)]/95 p-1 shadow-xs backdrop-blur">
          <button
            type="button"
            onClick={handleZoomIn}
            disabled={zoom === "indus"}
            aria-label="Zoom in"
            title="Zoom in"
            className="flex h-6 w-6 items-center justify-center rounded text-[var(--color-ink)] hover:bg-[var(--color-surface-warm)] disabled:opacity-40"
          >
            <ZoomIn className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={zoom === "world"}
            aria-label="Zoom out"
            title="Zoom out"
            className="flex h-6 w-6 items-center justify-center rounded text-[var(--color-ink)] hover:bg-[var(--color-surface-warm)] disabled:opacity-40"
          >
            <ZoomOut className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom("india")}
            aria-label="Reset to Indian Subcontinent"
            title="Reset to Indian Subcontinent"
            className="flex h-6 w-6 items-center justify-center rounded text-[var(--color-ink-muted)] hover:bg-[var(--color-surface-warm)] hover:text-[var(--color-ink)]"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>

        <svg
          viewBox={zoomCfg.viewBox}
          className="h-full w-full select-none transition-all duration-500 ease-out"
          preserveAspectRatio="xMidYMid meet"
          role="img"
          aria-label={`Accurate borderless world map zoomed to ${zoomCfg.label}`}
        >
          {/* Accurate Borderless World Landmass (Natural Earth 110m) */}
          <path
            d={WORLD_LAND_PATH}
            fill="var(--color-paper)"
            stroke="var(--color-brand)"
            strokeOpacity="0.45"
            strokeWidth={0.35 * scale}
          />

          {/* Indus–Mesopotamia Maritime Trade Corridor */}
          <path
            d={`M ${lotX},${lotY} Q ${(lotX + magX) / 2},${lotY + 4} ${magX},${magY} Q ${(magX + dilX) / 2},${magY - 1} ${dilX},${dilY} L ${urX},${urY}`}
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth={0.75 * scale}
            strokeDasharray={`${1.8 * scale} ${1.2 * scale}`}
          >
            <animate
              attributeName="stroke-dashoffset"
              from={String(6 * scale)}
              to="0"
              dur="1.4s"
              repeatCount="indefinite"
            />
          </path>

          {/* Historical Pins at Exact Geographic Coordinates */}
          {ATLAS_PINS.map((pin) => {
            if (zoom === "india" || zoom === "indus") {
              if (pin.kind === "trade") return null;
            }
            const [x, y] = project(pin.lon, pin.lat);
            const active = pin.id === selectedPin.id;
            const fill =
              pin.kind === "boundary" || pin.kind === "trade"
                ? "var(--color-accent)"
                : "var(--color-brand)";

            const r = (active ? 1.85 : 1.35) * scale;
            const dx = (pin.labelDx ?? 1.4) * scale;
            const dy = (pin.labelDy ?? 0.6) * scale;

            return (
              <g
                key={pin.id}
                onClick={() => setSelectedId(pin.id)}
                onMouseEnter={() => setSelectedId(pin.id)}
                className="cursor-pointer"
              >
                {active && (
                  <circle
                    cx={x}
                    cy={y}
                    r={3.2 * scale}
                    fill={fill}
                    fillOpacity="0.22"
                  />
                )}
                <circle
                  cx={x}
                  cy={y}
                  r={r}
                  fill={fill}
                  stroke="var(--color-surface)"
                  strokeWidth={0.45 * scale}
                />
                {zoom !== "world" && (
                  <text
                    x={x + dx}
                    y={y + dy}
                    textAnchor={dx < 0 ? "end" : "start"}
                    fill="var(--color-ink)"
                    fontSize={(active ? 2.7 : 2.3) * scale}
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

      {/* Selected Pin Info Card */}
      <div className="mt-2.5 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 p-3">
        <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-wider">
          <span className="text-[var(--color-accent)]">{selectedPin.region}</span>
          {selectedPin.river && (
            <span className="text-[var(--color-brand)]">
              River: {selectedPin.river}
            </span>
          )}
        </div>
        <h4 className="mt-0.5 text-sm font-extrabold text-[var(--color-ink)]">
          {selectedPin.name}
        </h4>
        <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-ink)]">
          {selectedPin.detail}
        </p>
      </div>
    </section>
  );
}
