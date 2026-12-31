"use client";

import { useState } from "react";
import { Image as ImageIcon, Layers, Map, PlayCircle } from "lucide-react";
import { BrickRatioCard, CityBlueprintCard } from "@/components/IVCVisualGuides";
import { InteractiveEditorialStage } from "@/components/InteractiveEditorialStage";
import { EDITORIAL_VISUALS } from "@/data/editorialVisuals";

export function CityPlanVisualCard() {
  const [tab, setTab] = useState<"cutaway" | "blueprint">("cutaway");

  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
          Harappan Town Planning
        </span>
        <div className="inline-flex rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setTab("cutaway")}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold transition ${
              tab === "cutaway"
                ? "bg-[var(--color-brand)] text-white"
                : "text-[var(--color-ink-muted)]"
            }`}
          >
            <ImageIcon className="h-3 w-3" />
            Interactive Cutaway
          </button>
          <button
            type="button"
            onClick={() => setTab("blueprint")}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold transition ${
              tab === "blueprint"
                ? "bg-[var(--color-brand)] text-white"
                : "text-[var(--color-ink-muted)]"
            }`}
          >
            <Map className="h-3 w-3" />
            Blueprint
          </button>
        </div>
      </div>

      {tab === "cutaway" ? (
        <div className="min-h-0 flex-1">
          <InteractiveEditorialStage {...EDITORIAL_VISUALS.ivcTownPlanning} title="Click zones or press Tour" />
        </div>
      ) : (
        <div className="min-h-0 flex-1">
          <CityBlueprintCard />
        </div>
      )}
    </div>
  );
}

export function TradeAndBrickVisualCard() {
  const [tab, setTab] = useState<"animated" | "brick">("animated");

  return (
    <div className="flex h-full flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-brand)]">
          Economy, Trade &amp; Bricks
        </span>
        <div className="inline-flex rounded-lg border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-0.5 text-[11px]">
          <button
            type="button"
            onClick={() => setTab("animated")}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold transition ${
              tab === "animated"
                ? "bg-[var(--color-brand)] text-white"
                : "text-[var(--color-ink-muted)]"
            }`}
          >
            <PlayCircle className="h-3 w-3" />
            Interactive Guide
          </button>
          <button
            type="button"
            onClick={() => setTab("brick")}
            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 font-semibold transition ${
              tab === "brick"
                ? "bg-[var(--color-brand)] text-white"
                : "text-[var(--color-ink-muted)]"
            }`}
          >
            <Layers className="h-3 w-3" />
            Brick 1:2:4
          </button>
        </div>
      </div>

      <div className="min-h-0 flex-1">
        {tab === "animated" ? (
          <InteractiveEditorialStage {...EDITORIAL_VISUALS.ivcTradeEconomy} title="Click sections or press Tour" />
        ) : (
          <BrickRatioCard />
        )}
      </div>
    </div>
  );
}
