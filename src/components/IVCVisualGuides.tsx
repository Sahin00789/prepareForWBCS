"use client";

import { useState } from "react";
import { Compass, Layers, Map, MousePointerClick, ShieldAlert } from "lucide-react";

interface BoundarySite {
  id: string;
  direction: string;
  name: string;
  state: string;
  river: string;
  phase: string;
  fact: string;
  cx: number;
  cy: number;
}

const BOUNDARY_SITES: BoundarySite[] = [
  {
    id: "manda",
    direction: "NORTH",
    name: "Manda",
    state: "Jammu & Kashmir",
    river: "Chenab",
    phase: "Mature & Late Harappan",
    fact: "Northernmost Harappan site in India. Located near Jammu on the right bank of the Chenab river.",
    cx: 300,
    cy: 56,
  },
  {
    id: "alamgirpur",
    direction: "EAST",
    name: "Alamgirpur",
    state: "Uttar Pradesh (Meerut)",
    river: "Hindon (tributary of Yamuna)",
    phase: "Late Harappan",
    fact: "Easternmost Harappan site. Evidence of cotton cloth impression on a trough was found here.",
    cx: 486,
    cy: 160,
  },
  {
    id: "daimabad",
    direction: "SOUTH",
    name: "Daimabad",
    state: "Maharashtra (Ahmednagar)",
    river: "Pravara (tributary of Godavari)",
    phase: "Late Harappan / Chalcolithic",
    fact: "Southernmost site. Famous for a hoard of heavy bronze sculptures (chariot, elephant, rhino, buffalo).",
    cx: 300,
    cy: 264,
  },
  {
    id: "sutkagendor",
    direction: "WEST",
    name: "Sutkagendor",
    state: "Baluchistan (Pakistan)",
    river: "Dasht (near Makran coast)",
    phase: "Mature Harappan",
    fact: "Westernmost site, excavated by Aurel Stein (1929). Acted as a fortified coastal trading outpost with Mesopotamia.",
    cx: 114,
    cy: 160,
  },
];

interface CityZone {
  id: string;
  label: string;
  shortDesc: string;
  examTip: string;
}

const CITY_ZONES: CityZone[] = [
  {
    id: "citadel",
    label: "Citadel (West)",
    shortDesc:
      "Raised mud-brick platform on the western side, fortified by thick brick walls. Housed public, ceremonial, and administrative structures.",
    examTip:
      "Exceptions: Chanhudaro had NO citadel. Dholavira had 3 parts (Citadel, Middle Town, Lower Town).",
  },
  {
    id: "great-bath",
    label: "Great Bath",
    shortDesc:
      "Stepped rectangular tank at Mohenjo-daro waterproofed with gypsum mortar and bitumen. Used for ritual purification baths.",
    examTip: "Always linked to Mohenjo-daro in WBCS Prelims.",
  },
  {
    id: "granary",
    label: "Great Granary",
    shortDesc:
      "Massive brick warehouses with air ducts to keep surplus grain dry for urban workers and emergencies.",
    examTip: "Largest building in Mohenjo-daro; 6 granaries found in a row at Harappa.",
  },
  {
    id: "lower-town",
    label: "Lower Town (East)",
    shortDesc:
      "Larger residential area east of the Citadel where common citizens, artisans, and merchants lived in courtyard houses.",
    examTip: "Most houses had private wells and bathrooms facing away from main street dust.",
  },
  {
    id: "grid",
    label: "Grid Streets",
    shortDesc:
      "Straight streets ran north–south and east–west, intersecting cleanly at 90° right angles like a modern planned sector.",
    examTip: "This city layout is called the 'Grid System' or 'Chessboard Pattern'.",
  },
  {
    id: "drains",
    label: "Covered Underground Drains",
    shortDesc:
      "House drains poured into street drains covered with stone slabs and fitted with inspection manholes for easy cleaning.",
    examTip: "Unique feature among ancient civilizations — shows advanced civic hygiene.",
  },
];

interface SealItem {
  id: string;
  label: string;
  role: string;
  detail: string;
  tone: "center" | "animal" | "deer" | "trap";
}

const SEAL_ITEMS: SealItem[] = [
  {
    id: "shiva",
    label: "Proto-Shiva",
    role: "Central Male Deity",
    detail:
      "Three-faced horned figure seated in a yogic (Padmasana) posture on a low throne. Identified by Sir John Marshall as 'Pashupati Mahadeva'.",
    tone: "center",
  },
  {
    id: "elephant",
    label: "Elephant",
    role: "Top Left Animal",
    detail: "Appears on the viewer's left (deity's right) above the tiger on the Mohenjo-daro steatite seal.",
    tone: "animal",
  },
  {
    id: "tiger",
    label: "Tiger",
    role: "Bottom Left Animal",
    detail: "Paired below the elephant on the left side of the Pashupati seal.",
    tone: "animal",
  },
  {
    id: "rhino",
    label: "Rhino",
    role: "Top Right Animal",
    detail: "Rhinoceros stands on the viewer's right (deity's left), showing Harappans knew lush river-marsh fauna.",
    tone: "animal",
  },
  {
    id: "buffalo",
    label: "Buffalo",
    role: "Bottom Right Animal",
    detail: "Wild water buffalo placed below the rhinoceros on the right side of the seal.",
    tone: "animal",
  },
  {
    id: "deer",
    label: "2 Deer",
    role: "Beneath the Throne",
    detail: "Two small deer (or antelopes) look back toward the center directly under the deity's seat.",
    tone: "deer",
  },
  {
    id: "trap",
    label: "Lion & Cow",
    role: "NOT Present!",
    detail: "Frequent WBCS trick option: neither a LION nor a COW appears on the Pashupati seal (and horse is absent too).",
    tone: "trap",
  },
];

export function HarappanVisualGuides() {
  return (
    <div className="space-y-5 sm:space-y-6">
      <BoundaryMapCard />
      <CityBlueprintCard />
      <BrickRatioCard />
      <PashupatiSealCard />
    </div>
  );
}

export function BoundaryMapCard() {
  const [selectedSiteId, setSelectedSiteId] = useState<string>("manda");
  const activeSite =
    BOUNDARY_SITES.find((s) => s.id === selectedSiteId) ?? BOUNDARY_SITES[0];

  return (
    <section
      aria-label="Interactive extreme boundary sites map"
      className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
            <Compass className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-[var(--color-ink)]">
              Interactive Map: 4 Extreme Boundary Sites
            </h3>
            <p className="text-[11px] text-[var(--color-ink-muted)]">
              Click any dot for State, River &amp; WBCS fact
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-warm)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
          <MousePointerClick className="h-3 w-3" /> Interactive
        </span>
      </div>

      <div className="space-y-3">
        <div className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2 sm:p-3">
          <svg
            viewBox="0 0 600 320"
            className="mx-auto h-auto max-h-[240px] w-full select-none xl:max-h-[270px]"
            role="img"
            aria-label="Interactive diamond map of Manda, Alamgirpur, Daimabad, and Sutkagendor"
          >
            <polygon
              points="300,56 486,160 300,264 114,160"
              fill="var(--color-brand-light)"
              fillOpacity="0.45"
              stroke="var(--color-brand)"
              strokeWidth="2"
              strokeDasharray="6 4"
            />
            <line
              x1="300"
              y1="56"
              x2="300"
              y2="264"
              stroke="var(--color-brand)"
              strokeOpacity="0.3"
              strokeWidth="1.5"
            />
            <line
              x1="114"
              y1="160"
              x2="486"
              y2="160"
              stroke="var(--color-brand)"
              strokeOpacity="0.3"
              strokeWidth="1.5"
            />

            <rect
              x="220"
              y="138"
              width="160"
              height="44"
              rx="10"
              fill="var(--color-surface)"
              stroke="var(--color-border-soft)"
              strokeWidth="1.5"
            />
            <text
              x="300"
              y="157"
              textAnchor="middle"
              fill="var(--color-brand)"
              fontSize="12"
              fontWeight="700"
            >
              ~1.3 Million sq km
            </text>
            <text
              x="300"
              y="173"
              textAnchor="middle"
              fill="var(--color-ink-muted)"
              fontSize="10"
            >
              Harappan Extent
            </text>

            {BOUNDARY_SITES.map((site) => {
              const active = site.id === activeSite.id;
              return (
                <g
                  key={site.id}
                  onClick={() => setSelectedSiteId(site.id)}
                  onMouseEnter={() => setSelectedSiteId(site.id)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${site.direction}: ${site.name}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedSiteId(site.id);
                    }
                  }}
                >
                  {active && (
                    <circle
                      cx={site.cx}
                      cy={site.cy}
                      r="18"
                      fill="var(--color-accent)"
                      fillOpacity="0.2"
                    />
                  )}
                  <circle
                    cx={site.cx}
                    cy={site.cy}
                    r={active ? 11 : 8}
                    fill={active ? "var(--color-accent)" : "var(--color-brand)"}
                    stroke="var(--color-surface)"
                    strokeWidth="2.5"
                  />
                  {site.id === "manda" && (
                    <>
                      <text x="300" y="20" textAnchor="middle" fill={active ? "var(--color-accent)" : "var(--color-brand)"} fontSize="10.5" fontWeight="700">NORTH</text>
                      <text x="300" y="35" textAnchor="middle" fill="var(--color-ink)" fontSize="13" fontWeight="700">Manda (J&amp;K)</text>
                    </>
                  )}
                  {site.id === "daimabad" && (
                    <>
                      <text x="300" y="292" textAnchor="middle" fill="var(--color-ink)" fontSize="13" fontWeight="700">Daimabad (MH)</text>
                      <text x="300" y="308" textAnchor="middle" fill={active ? "var(--color-accent)" : "var(--color-brand)"} fontSize="10.5" fontWeight="700">SOUTH</text>
                    </>
                  )}
                  {site.id === "sutkagendor" && (
                    <>
                      <text x="96" y="148" textAnchor="end" fill={active ? "var(--color-accent)" : "var(--color-brand)"} fontSize="10.5" fontWeight="700">WEST</text>
                      <text x="96" y="165" textAnchor="end" fill="var(--color-ink)" fontSize="12.5" fontWeight="700">Sutkagendor</text>
                    </>
                  )}
                  {site.id === "alamgirpur" && (
                    <>
                      <text x="504" y="148" textAnchor="start" fill={active ? "var(--color-accent)" : "var(--color-brand)"} fontSize="10.5" fontWeight="700">EAST</text>
                      <text x="504" y="165" textAnchor="start" fill="var(--color-ink)" fontSize="12.5" fontWeight="700">Alamgirpur</text>
                    </>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {BOUNDARY_SITES.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSelectedSiteId(s.id)}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                s.id === activeSite.id
                  ? "bg-[var(--color-accent)] text-white"
                  : "bg-[var(--color-surface-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {s.direction}: {s.name}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)]/50 p-3.5">
          <p className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
            {activeSite.direction} • {activeSite.phase}
          </p>
          <h4 className="mt-0.5 text-base font-extrabold text-[var(--color-ink)]">
            {activeSite.name} — {activeSite.state} ({activeSite.river})
          </h4>
          <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink)]">
            {activeSite.fact}
          </p>
        </div>
      </div>
    </section>
  );
}

export function CityBlueprintCard() {
  const [selectedZoneId, setSelectedZoneId] = useState<string>("great-bath");
  const activeZone =
    CITY_ZONES.find((z) => z.id === selectedZoneId) ?? CITY_ZONES[0];

  return (
    <section
      aria-label="Interactive Harappan city plan"
      className="flex h-full flex-col justify-between rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-3.5 shadow-2xs sm:rounded-2xl sm:p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
            <Map className="h-4 w-4" />
          </span>
          <div>
            <h3 className="text-sm font-bold text-[var(--color-ink)]">
              Interactive Blueprint: City Layout
            </h3>
            <p className="text-[11px] text-[var(--color-ink-muted)]">
              Click any zone to inspect purpose &amp; exam tips
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-warm)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
          <MousePointerClick className="h-3 w-3" /> Interactive
        </span>
      </div>

      <div className="flex min-h-0 flex-1 flex-col justify-between gap-2.5">
        <div className="flex min-h-[160px] flex-1 items-center justify-center rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2 sm:p-3">
          <svg
            viewBox="0 0 600 260"
            className="h-full w-full select-none"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Interactive top-down blueprint of a Harappan city"
          >
            <rect x="24" y="24" width="206" height="182" rx="10" fill={selectedZoneId === "citadel" ? "var(--color-accent-light)" : "var(--color-surface-warm)"} stroke={selectedZoneId === "citadel" ? "var(--color-accent)" : "var(--color-brand)"} strokeWidth={selectedZoneId === "citadel" ? 3 : 2} className="cursor-pointer transition" onClick={() => setSelectedZoneId("citadel")} />
            <text x="127" y="45" textAnchor="middle" fill="var(--color-ink)" fontSize="12" fontWeight="700" className="pointer-events-none">CITADEL (West • Raised)</text>

            <rect x="48" y="62" width="158" height="58" rx="6" fill={selectedZoneId === "great-bath" ? "var(--color-brand)" : "var(--color-brand-light)"} stroke="var(--color-brand)" strokeWidth="2" className="cursor-pointer transition" onClick={() => setSelectedZoneId("great-bath")} />
            <text x="127" y="95" textAnchor="middle" fill={selectedZoneId === "great-bath" ? "#ffffff" : "var(--color-brand)"} fontSize="12" fontWeight="700" className="pointer-events-none">Great Bath</text>

            <rect x="48" y="134" width="158" height="56" rx="6" fill={selectedZoneId === "granary" ? "var(--color-accent)" : "var(--color-accent-light)"} stroke="var(--color-accent)" strokeWidth="2" className="cursor-pointer transition" onClick={() => setSelectedZoneId("granary")} />
            <text x="127" y="166" textAnchor="middle" fill={selectedZoneId === "granary" ? "#ffffff" : "var(--color-accent)"} fontSize="12" fontWeight="700" className="pointer-events-none">Great Granary</text>

            <rect x="240" y="24" width="20" height="182" rx="4" fill={selectedZoneId === "grid" ? "var(--color-brand)" : "var(--color-border-soft)"} className="cursor-pointer transition" onClick={() => setSelectedZoneId("grid")} />

            <rect x="270" y="24" width="306" height="182" rx="10" fill={selectedZoneId === "lower-town" ? "var(--color-brand-light)" : "var(--color-surface-warm)"} stroke={selectedZoneId === "lower-town" ? "var(--color-brand)" : "var(--color-border-soft)"} strokeWidth={selectedZoneId === "lower-town" ? 3 : 2} className="cursor-pointer transition" onClick={() => setSelectedZoneId("lower-town")} />
            <text x="423" y="45" textAnchor="middle" fill="var(--color-ink)" fontSize="12" fontWeight="700" className="pointer-events-none">LOWER TOWN (East • Residential)</text>

            {[
              { x: 290, y: 60 },
              { x: 378, y: 60 },
              { x: 466, y: 60 },
              { x: 290, y: 132 },
              { x: 378, y: 132 },
              { x: 466, y: 132 },
            ].map((b, i) => (
              <rect key={i} x={b.x} y={b.y} width="74" height="52" rx="4" fill="var(--color-surface)" stroke={selectedZoneId === "grid" ? "var(--color-brand)" : "var(--color-border-soft)"} strokeWidth="1.5" className="cursor-pointer transition" onClick={() => setSelectedZoneId("lower-town")} />
            ))}

            <rect x="276" y="116" width="294" height="12" rx="2" fill={selectedZoneId === "grid" ? "var(--color-brand)" : "var(--color-border-soft)"} className="cursor-pointer transition" onClick={() => setSelectedZoneId("grid")} />

            <rect x="24" y="218" width="552" height="26" rx="6" fill={selectedZoneId === "drains" ? "var(--color-brand)" : "var(--color-brand-light)"} stroke="var(--color-brand)" strokeWidth="1.5" strokeDasharray="8 4" className="cursor-pointer transition" onClick={() => setSelectedZoneId("drains")} />
            <text x="300" y="235" textAnchor="middle" fill={selectedZoneId === "drains" ? "#ffffff" : "var(--color-brand)"} fontSize="11.5" fontWeight="700" className="pointer-events-none">Covered Underground Street Drains (Click to inspect)</text>
          </svg>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {CITY_ZONES.map((z) => (
            <button
              key={z.id}
              type="button"
              onClick={() => setSelectedZoneId(z.id)}
              className={`rounded-lg px-2 py-1 text-[11px] font-semibold transition ${
                z.id === activeZone.id
                  ? "bg-[var(--color-brand)] text-white"
                  : "bg-[var(--color-surface-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
              }`}
            >
              {z.label}
            </button>
          ))}
        </div>

        <div className="rounded-xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/50 p-3.5">
          <h4 className="text-sm font-extrabold text-[var(--color-ink)]">{activeZone.label}</h4>
          <p className="mt-1 text-xs leading-relaxed text-[var(--color-ink)]">{activeZone.shortDesc}</p>
          <p className="mt-2 rounded-lg bg-[var(--color-surface)] px-2.5 py-1.5 text-[11px] font-semibold text-[var(--color-accent)]">
            WBCS Tip: {activeZone.examTip}
          </p>
        </div>
      </div>
    </section>
  );
}

export function BrickRatioCard() {
  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-5">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
          <Layers className="h-4 w-4" />
        </span>
        <h3 className="text-sm font-bold text-[var(--color-ink)]">
          Standardized Brick Ratio (1 : 2 : 4)
        </h3>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-3 rounded-xl bg-[var(--color-paper)] py-6">
        <div className="flex items-end gap-2.5">
          <div className="flex h-8 w-10 items-center justify-center rounded-sm bg-[var(--color-accent)] text-xs font-bold text-white shadow-xs">1</div>
          <div className="flex h-14 w-20 items-center justify-center rounded-sm bg-[var(--color-accent)]/85 text-sm font-bold text-white shadow-xs">2</div>
          <div className="flex h-20 w-36 items-center justify-center rounded-sm bg-[var(--color-accent)]/70 text-base font-bold text-white shadow-xs">4</div>
        </div>
        <p className="mt-2 text-center text-xs text-[var(--color-ink-muted)]">
          Thickness : Width : Length — uniform burnt bricks across Harappan cities
        </p>
      </div>
    </div>
  );
}

export function PashupatiSealCard() {
  const [selectedSealId, setSelectedSealId] = useState<string>("shiva");
  const activeSeal =
    SEAL_ITEMS.find((i) => i.id === selectedSealId) ?? SEAL_ITEMS[0];

  return (
    <div className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
            <ShieldAlert className="h-4 w-4" />
          </span>
          <h3 className="text-sm font-bold text-[var(--color-ink)]">
            Interactive Pashupati Seal
          </h3>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
          Click any item
        </span>
      </div>

      <div className="grid flex-1 grid-cols-3 gap-2 rounded-xl bg-[var(--color-paper)] p-3 text-center text-xs">
        <div className="flex flex-col justify-center gap-2">
          {["elephant", "tiger"].map((id) => {
            const item = SEAL_ITEMS.find((i) => i.id === id)!;
            const active = selectedSealId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedSealId(id)}
                className={`rounded-lg border py-2 font-bold transition ${
                  active
                    ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white shadow-sm"
                    : "border-[var(--color-brand)]/25 bg-[var(--color-brand-light)] text-[var(--color-brand)] hover:border-[var(--color-brand)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setSelectedSealId("shiva")}
          className={`flex flex-col items-center justify-center rounded-xl border-2 px-1 py-2 transition ${
            selectedSealId === "shiva"
              ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white shadow-sm"
              : "border-[var(--color-accent)]/40 bg-[var(--color-accent-light)] text-[var(--color-ink)] hover:border-[var(--color-accent)]"
          }`}
        >
          <span className="text-[10px] font-bold uppercase tracking-wider opacity-85">Center</span>
          <span className="mt-0.5 text-xs font-extrabold">Proto-Shiva</span>
          <span className="mt-0.5 text-[10px] opacity-85">Yogic Pose</span>
        </button>

        <div className="flex flex-col justify-center gap-2">
          {["rhino", "buffalo"].map((id) => {
            const item = SEAL_ITEMS.find((i) => i.id === id)!;
            const active = selectedSealId === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedSealId(id)}
                className={`rounded-lg border py-2 font-bold transition ${
                  active
                    ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white shadow-sm"
                    : "border-[var(--color-brand)]/25 bg-[var(--color-brand-light)] text-[var(--color-brand)] hover:border-[var(--color-brand)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="col-span-3 flex gap-2 pt-1 text-[11px]">
          <button
            type="button"
            onClick={() => setSelectedSealId("deer")}
            className={`flex-1 rounded-md py-1.5 font-semibold transition ${
              selectedSealId === "deer"
                ? "bg-[var(--color-success)] text-white"
                : "bg-[var(--color-success-light)] text-[var(--color-success)]"
            }`}
          >
            Below: 2 Deer
          </button>
          <button
            type="button"
            onClick={() => setSelectedSealId("trap")}
            className={`flex-1 rounded-md py-1.5 font-semibold transition ${
              selectedSealId === "trap"
                ? "bg-[var(--color-danger)] text-white"
                : "bg-[var(--color-danger-light)] text-[var(--color-danger)]"
            }`}
          >
            NOT: Lion &amp; Cow
          </button>
        </div>
      </div>

      <div className="mt-3 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 px-3 py-2 text-xs leading-relaxed text-[var(--color-ink)]">
        <strong className="text-[var(--color-brand)]">
          {activeSeal.label} ({activeSeal.role}):
        </strong>{" "}
        {activeSeal.detail}
      </div>
    </div>
  );
}

// Keep unused original helper signature reference clean
function _UnusedMarker() {
  return null;
}

export const _unusedOriginal = _UnusedMarker;

// Remove unused export if needed by retaining clean API only

export function __LegacyStart() {
  return null;
}

// Placeholder comment end

export function _HarappanVisualGuidesOriginal() {
  const [selectedSiteId, setSelectedSiteId] = useState<string>("manda");
  const [selectedZoneId, setSelectedZoneId] = useState<string>("great-bath");
  const [selectedSealId, setSelectedSealId] = useState<string>("shiva");

  const activeSite =
    BOUNDARY_SITES.find((s) => s.id === selectedSiteId) ?? BOUNDARY_SITES[0];
  const activeZone =
    CITY_ZONES.find((z) => z.id === selectedZoneId) ?? CITY_ZONES[0];
  const activeSeal =
    SEAL_ITEMS.find((i) => i.id === selectedSealId) ?? SEAL_ITEMS[0];

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* 1. Interactive Geographical Boundary Map */}
      <section
        aria-label="Interactive extreme boundary sites map"
        className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-6"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
              <Compass className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[var(--color-ink)] sm:text-base">
                Interactive Map: 4 Extreme Boundary Sites
              </h3>
              <p className="text-[11px] text-[var(--color-ink-muted)] sm:text-xs">
                Click any site dot to inspect its State, River &amp; WBCS Exam Fact
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-warm)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
            <MousePointerClick className="h-3 w-3" /> Interactive SVG
          </span>
        </div>

        <div className="grid items-center gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2 sm:p-4 lg:col-span-7">
            <svg
              viewBox="0 0 600 320"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive diamond map of Manda, Alamgirpur, Daimabad, and Sutkagendor"
            >
              <polygon
                points="300,56 486,160 300,264 114,160"
                fill="var(--color-brand-light)"
                fillOpacity="0.45"
                stroke="var(--color-brand)"
                strokeWidth="2"
                strokeDasharray="6 4"
              />
              <line
                x1="300"
                y1="56"
                x2="300"
                y2="264"
                stroke="var(--color-brand)"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />
              <line
                x1="114"
                y1="160"
                x2="486"
                y2="160"
                stroke="var(--color-brand)"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />

              {/* Center label */}
              <rect
                x="220"
                y="138"
                width="160"
                height="44"
                rx="10"
                fill="var(--color-surface)"
                stroke="var(--color-border-soft)"
                strokeWidth="1.5"
              />
              <text
                x="300"
                y="157"
                textAnchor="middle"
                fill="var(--color-brand)"
                fontSize="12"
                fontWeight="700"
              >
                ~1.3 Million sq km
              </text>
              <text
                x="300"
                y="173"
                textAnchor="middle"
                fill="var(--color-ink-muted)"
                fontSize="10"
              >
                Harappan Extent
              </text>

              {/* Interactive nodes */}
              {BOUNDARY_SITES.map((site) => {
                const active = site.id === activeSite.id;
                return (
                  <g
                    key={site.id}
                    onClick={() => setSelectedSiteId(site.id)}
                    onMouseEnter={() => setSelectedSiteId(site.id)}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${site.direction}: ${site.name}`}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedSiteId(site.id);
                      }
                    }}
                  >
                    {active && (
                      <circle
                        cx={site.cx}
                        cy={site.cy}
                        r="18"
                        fill="var(--color-accent)"
                        fillOpacity="0.2"
                      />
                    )}
                    <circle
                      cx={site.cx}
                      cy={site.cy}
                      r={active ? 11 : 8}
                      fill={active ? "var(--color-accent)" : "var(--color-brand)"}
                      stroke="var(--color-surface)"
                      strokeWidth="2.5"
                    />
                    {site.id === "manda" && (
                      <>
                        <text
                          x="300"
                          y="20"
                          textAnchor="middle"
                          fill={active ? "var(--color-accent)" : "var(--color-brand)"}
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          NORTH
                        </text>
                        <text
                          x="300"
                          y="35"
                          textAnchor="middle"
                          fill="var(--color-ink)"
                          fontSize="13"
                          fontWeight="700"
                        >
                          Manda (J&amp;K)
                        </text>
                      </>
                    )}
                    {site.id === "daimabad" && (
                      <>
                        <text
                          x="300"
                          y="292"
                          textAnchor="middle"
                          fill="var(--color-ink)"
                          fontSize="13"
                          fontWeight="700"
                        >
                          Daimabad (MH)
                        </text>
                        <text
                          x="300"
                          y="308"
                          textAnchor="middle"
                          fill={active ? "var(--color-accent)" : "var(--color-brand)"}
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          SOUTH
                        </text>
                      </>
                    )}
                    {site.id === "sutkagendor" && (
                      <>
                        <text
                          x="96"
                          y="148"
                          textAnchor="end"
                          fill={active ? "var(--color-accent)" : "var(--color-brand)"}
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          WEST
                        </text>
                        <text
                          x="96"
                          y="165"
                          textAnchor="end"
                          fill="var(--color-ink)"
                          fontSize="12.5"
                          fontWeight="700"
                        >
                          Sutkagendor
                        </text>
                      </>
                    )}
                    {site.id === "alamgirpur" && (
                      <>
                        <text
                          x="504"
                          y="148"
                          textAnchor="start"
                          fill={active ? "var(--color-accent)" : "var(--color-brand)"}
                          fontSize="10.5"
                          fontWeight="700"
                        >
                          EAST
                        </text>
                        <text
                          x="504"
                          y="165"
                          textAnchor="start"
                          fill="var(--color-ink)"
                          fontSize="12.5"
                          fontWeight="700"
                        >
                          Alamgirpur
                        </text>
                      </>
                    )}
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Live Info Panel */}
          <div className="space-y-3 lg:col-span-5">
            <div className="flex flex-wrap gap-1.5">
              {BOUNDARY_SITES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setSelectedSiteId(s.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    s.id === activeSite.id
                      ? "bg-[var(--color-accent)] text-white"
                      : "bg-[var(--color-surface-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {s.direction}: {s.name}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--color-accent)]/30 bg-[var(--color-accent-light)]/50 p-4">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
                {activeSite.direction} • {activeSite.phase}
              </p>
              <h4 className="mt-1 text-lg font-extrabold text-[var(--color-ink)]">
                {activeSite.name}
              </h4>
              <dl className="mt-2.5 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-[var(--color-surface)] px-2.5 py-1.5">
                  <dt className="text-[10px] font-semibold uppercase text-[var(--color-ink-muted)]">
                    Location
                  </dt>
                  <dd className="font-bold text-[var(--color-ink)]">{activeSite.state}</dd>
                </div>
                <div className="rounded-lg bg-[var(--color-surface)] px-2.5 py-1.5">
                  <dt className="text-[10px] font-semibold uppercase text-[var(--color-ink-muted)]">
                    River
                  </dt>
                  <dd className="font-bold text-[var(--color-brand)]">{activeSite.river}</dd>
                </div>
              </dl>
              <p className="mt-3 text-xs leading-relaxed text-[var(--color-ink)]">
                {activeSite.fact}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive City Blueprint SVG */}
      <section
        aria-label="Interactive Harappan city plan"
        className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-6"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
              <Map className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-[var(--color-ink)] sm:text-base">
                Interactive Blueprint: Harappan City Layout
              </h3>
              <p className="text-[11px] text-[var(--color-ink-muted)] sm:text-xs">
                Click any zone on the blueprint to learn its purpose &amp; exam exceptions
              </p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-surface-warm)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
            <MousePointerClick className="h-3 w-3" /> Interactive SVG
          </span>
        </div>

        <div className="grid items-center gap-4 lg:grid-cols-12">
          <div className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-paper)] p-2 sm:p-4 lg:col-span-7">
            <svg
              viewBox="0 0 600 260"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Interactive top-down blueprint of a Harappan city with Citadel, Great Bath, Granary, Lower Town, Grid Streets, and Covered Drains"
            >
              {/* West Citadel Fortified Wall */}
              <rect
                x="24"
                y="24"
                width="206"
                height="182"
                rx="10"
                fill={selectedZoneId === "citadel" ? "var(--color-accent-light)" : "var(--color-surface-warm)"}
                stroke={selectedZoneId === "citadel" ? "var(--color-accent)" : "var(--color-brand)"}
                strokeWidth={selectedZoneId === "citadel" ? 3 : 2}
                className="cursor-pointer transition"
                onClick={() => setSelectedZoneId("citadel")}
              />
              <text
                x="127"
                y="45"
                textAnchor="middle"
                fill="var(--color-ink)"
                fontSize="12"
                fontWeight="700"
                className="pointer-events-none"
              >
                CITADEL (West • Raised)
              </text>

              {/* Great Bath */}
              <rect
                x="48"
                y="62"
                width="158"
                height="58"
                rx="6"
                fill={selectedZoneId === "great-bath" ? "var(--color-brand)" : "var(--color-brand-light)"}
                stroke="var(--color-brand)"
                strokeWidth="2"
                className="cursor-pointer transition"
                onClick={() => setSelectedZoneId("great-bath")}
              />
              <text
                x="127"
                y="95"
                textAnchor="middle"
                fill={selectedZoneId === "great-bath" ? "#ffffff" : "var(--color-brand)"}
                fontSize="12"
                fontWeight="700"
                className="pointer-events-none"
              >
                Great Bath
              </text>

              {/* Granary */}
              <rect
                x="48"
                y="134"
                width="158"
                height="56"
                rx="6"
                fill={selectedZoneId === "granary" ? "var(--color-accent)" : "var(--color-accent-light)"}
                stroke="var(--color-accent)"
                strokeWidth="2"
                className="cursor-pointer transition"
                onClick={() => setSelectedZoneId("granary")}
              />
              <text
                x="127"
                y="166"
                textAnchor="middle"
                fill={selectedZoneId === "granary" ? "#ffffff" : "var(--color-accent)"}
                fontSize="12"
                fontWeight="700"
                className="pointer-events-none"
              >
                Great Granary
              </text>

              {/* Main Dividing Grid Street */}
              <rect
                x="240"
                y="24"
                width="20"
                height="182"
                rx="4"
                fill={selectedZoneId === "grid" ? "var(--color-brand)" : "var(--color-border-soft)"}
                className="cursor-pointer transition"
                onClick={() => setSelectedZoneId("grid")}
              />

              {/* Lower Town (East) */}
              <rect
                x="270"
                y="24"
                width="306"
                height="182"
                rx="10"
                fill={selectedZoneId === "lower-town" ? "var(--color-brand-light)" : "var(--color-surface-warm)"}
                stroke={selectedZoneId === "lower-town" ? "var(--color-brand)" : "var(--color-border-soft)"}
                strokeWidth={selectedZoneId === "lower-town" ? 3 : 2}
                className="cursor-pointer transition"
                onClick={() => setSelectedZoneId("lower-town")}
              />
              <text
                x="423"
                y="45"
                textAnchor="middle"
                fill="var(--color-ink)"
                fontSize="12"
                fontWeight="700"
                className="pointer-events-none"
              >
                LOWER TOWN (East • Residential)
              </text>

              {/* Grid Blocks inside Lower Town */}
              {[
                { x: 290, y: 60 },
                { x: 378, y: 60 },
                { x: 466, y: 60 },
                { x: 290, y: 132 },
                { x: 378, y: 132 },
                { x: 466, y: 132 },
              ].map((b, i) => (
                <rect
                  key={i}
                  x={b.x}
                  y={b.y}
                  width="74"
                  height="52"
                  rx="4"
                  fill="var(--color-surface)"
                  stroke={selectedZoneId === "grid" ? "var(--color-brand)" : "var(--color-border-soft)"}
                  strokeWidth="1.5"
                  className="cursor-pointer transition"
                  onClick={() => setSelectedZoneId("lower-town")}
                />
              ))}

              {/* Cross Street highlight */}
              <rect
                x="276"
                y="116"
                width="294"
                height="12"
                rx="2"
                fill={selectedZoneId === "grid" ? "var(--color-brand)" : "var(--color-border-soft)"}
                className="cursor-pointer transition"
                onClick={() => setSelectedZoneId("grid")}
              />

              {/* Covered Underground Drains Bar along South edge */}
              <rect
                x="24"
                y="218"
                width="552"
                height="26"
                rx="6"
                fill={selectedZoneId === "drains" ? "var(--color-brand)" : "var(--color-brand-light)"}
                stroke="var(--color-brand)"
                strokeWidth="1.5"
                strokeDasharray="8 4"
                className="cursor-pointer transition"
                onClick={() => setSelectedZoneId("drains")}
              />
              <text
                x="300"
                y="235"
                textAnchor="middle"
                fill={selectedZoneId === "drains" ? "#ffffff" : "var(--color-brand)"}
                fontSize="11.5"
                fontWeight="700"
                className="pointer-events-none"
              >
                Covered Underground Street Drains (Click to inspect)
              </text>
            </svg>
          </div>

          <div className="space-y-3 lg:col-span-5">
            <div className="flex flex-wrap gap-1.5">
              {CITY_ZONES.map((z) => (
                <button
                  key={z.id}
                  type="button"
                  onClick={() => setSelectedZoneId(z.id)}
                  className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                    z.id === activeZone.id
                      ? "bg-[var(--color-brand)] text-white"
                      : "bg-[var(--color-surface-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  {z.label}
                </button>
              ))}
            </div>

            <div className="rounded-xl border border-[var(--color-brand)]/25 bg-[var(--color-brand-light)]/50 p-4">
              <h4 className="text-base font-extrabold text-[var(--color-ink)]">
                {activeZone.label}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-ink)]">
                {activeZone.shortDesc}
              </p>
              <p className="mt-3 rounded-lg bg-[var(--color-surface)] px-3 py-2 text-[11px] font-semibold text-[var(--color-accent)]">
                WBCS Tip: {activeZone.examTip}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Brick Ratio + Interactive Pashupati Seal */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Brick Ratio */}
        <div className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-5">
          <div className="mb-3 flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-accent-light)] text-[var(--color-accent)]">
              <Layers className="h-4 w-4" />
            </span>
            <h3 className="text-sm font-bold text-[var(--color-ink)]">
              Standardized Brick Ratio (1 : 2 : 4)
            </h3>
          </div>
          <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-[var(--color-paper)] py-6">
            <div className="flex items-end gap-2.5">
              <div className="flex h-8 w-10 items-center justify-center rounded-sm bg-[var(--color-accent)] text-xs font-bold text-white shadow-xs">
                1
              </div>
              <div className="flex h-14 w-20 items-center justify-center rounded-sm bg-[var(--color-accent)]/85 text-sm font-bold text-white shadow-xs">
                2
              </div>
              <div className="flex h-20 w-36 items-center justify-center rounded-sm bg-[var(--color-accent)]/70 text-base font-bold text-white shadow-xs">
                4
              </div>
            </div>
            <p className="mt-2 text-center text-xs text-[var(--color-ink-muted)]">
              Thickness : Width : Length — uniform burnt bricks across Harappan cities
            </p>
          </div>
        </div>

        {/* Interactive Pashupati Seal */}
        <div className="rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-4 shadow-2xs sm:rounded-2xl sm:p-5">
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--color-brand-light)] text-[var(--color-brand)]">
                <ShieldAlert className="h-4 w-4" />
              </span>
              <h3 className="text-sm font-bold text-[var(--color-ink)]">
                Interactive Pashupati Seal
              </h3>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-ink-muted)]">
              Click any item
            </span>
          </div>

          <div className="grid flex-1 grid-cols-3 gap-2 rounded-xl bg-[var(--color-paper)] p-3 text-center text-xs">
            <div className="flex flex-col justify-center gap-2">
              {["elephant", "tiger"].map((id) => {
                const item = SEAL_ITEMS.find((i) => i.id === id)!;
                const active = selectedSealId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedSealId(id)}
                    className={`rounded-lg border py-2 font-bold transition ${
                      active
                        ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white shadow-sm"
                        : "border-[var(--color-brand)]/25 bg-[var(--color-brand-light)] text-[var(--color-brand)] hover:border-[var(--color-brand)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setSelectedSealId("shiva")}
              className={`flex flex-col items-center justify-center rounded-xl border-2 px-1 py-2 transition ${
                selectedSealId === "shiva"
                  ? "border-[var(--color-accent)] bg-[var(--color-accent)] text-white shadow-sm"
                  : "border-[var(--color-accent)]/40 bg-[var(--color-accent-light)] text-[var(--color-ink)] hover:border-[var(--color-accent)]"
              }`}
            >
              <span className="text-[10px] font-bold uppercase tracking-wider opacity-85">
                Center
              </span>
              <span className="mt-0.5 text-xs font-extrabold">Proto-Shiva</span>
              <span className="mt-0.5 text-[10px] opacity-85">Yogic Pose</span>
            </button>

            <div className="flex flex-col justify-center gap-2">
              {["rhino", "buffalo"].map((id) => {
                const item = SEAL_ITEMS.find((i) => i.id === id)!;
                const active = selectedSealId === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setSelectedSealId(id)}
                    className={`rounded-lg border py-2 font-bold transition ${
                      active
                        ? "border-[var(--color-brand)] bg-[var(--color-brand)] text-white shadow-sm"
                        : "border-[var(--color-brand)]/25 bg-[var(--color-brand-light)] text-[var(--color-brand)] hover:border-[var(--color-brand)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="col-span-3 flex gap-2 pt-1 text-[11px]">
              <button
                type="button"
                onClick={() => setSelectedSealId("deer")}
                className={`flex-1 rounded-md py-1.5 font-semibold transition ${
                  selectedSealId === "deer"
                    ? "bg-[var(--color-success)] text-white"
                    : "bg-[var(--color-success-light)] text-[var(--color-success)]"
                }`}
              >
                Below: 2 Deer
              </button>
              <button
                type="button"
                onClick={() => setSelectedSealId("trap")}
                className={`flex-1 rounded-md py-1.5 font-semibold transition ${
                  selectedSealId === "trap"
                    ? "bg-[var(--color-danger)] text-white"
                    : "bg-[var(--color-danger-light)] text-[var(--color-danger)]"
                }`}
              >
                NOT: Lion &amp; Cow
              </button>
            </div>
          </div>

          <div className="mt-3 rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)]/60 px-3 py-2 text-xs leading-relaxed text-[var(--color-ink)]">
            <strong className="text-[var(--color-brand)]">
              {activeSeal.label} ({activeSeal.role}):
            </strong>{" "}
            {activeSeal.detail}
          </div>
        </div>
      </div>
    </div>
  );
}
