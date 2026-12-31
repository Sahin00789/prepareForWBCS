"use client";

import { useEffect, useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

export type HotspotSvgShape =
  | {
      type: "rect";
      x: number;
      y: number;
      w: number;
      h: number;
      rx?: number;
    }
  | {
      type: "circle";
      cx: number;
      cy: number;
      r: number;
    }
  | {
      type: "polygon";
      points: string;
    };

export interface ImageHotspot {
  id: string;
  label: string;
  /** Focus X in percentage (0-100) */
  x: number;
  /** Focus Y in percentage (0-100) */
  y: number;
  badge?: string;
  description: string;
  examTip?: string;
  /** Optional SVG highlight region in 1600x900 viewBox coordinates */
  svgRegion?: HotspotSvgShape;
  /** Optional animated SVG flow/river path in 1600x900 viewBox coordinates */
  svgFlowPath?: string;
}

export interface InteractiveEditorialStageProps {
  title: string;
  imageSrc: string;
  imageAlt: string;
  hotspots: ImageHotspot[];
  /** Auto-start the animated tour when mounted */
  autoPlay?: boolean;
  /** Kept for backwards compatibility */
  defaultFocusZoom?: boolean;
  /** Controlled focus index (used by the visual explainer cards) */
  activeIndex?: number;
  /** Fired whenever the focused hotspot changes (click, tour, prev/next) */
  onSelectIndex?: (index: number) => void;
}

const MIN_ZOOM = 1;
const MAX_ZOOM = 4.5;

export function InteractiveEditorialStage({
  title,
  imageSrc,
  imageAlt,
  hotspots,
  autoPlay = false,
  activeIndex,
  onSelectIndex,
}: InteractiveEditorialStageProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [mapStyle, setMapStyle] = useState<"classic" | "relief" | "hydro" | "slate">("classic");
  const [autoFocusZoom, setAutoFocusZoom] = useState(true);
  const didMountRef = useRef(false);

  const isGeoMap = imageSrc.includes("/geo-");

  const viewportRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const onSelectIndexRef = useRef(onSelectIndex);
  onSelectIndexRef.current = onSelectIndex;

  const safeIdx =
    hotspots.length > 0
      ? Math.min(Math.max(activeIndex ?? activeIdx, 0), hotspots.length - 1)
      : 0;
  const active = hotspots[safeIdx];
  const safeIdxRef = useRef(safeIdx);
  safeIdxRef.current = safeIdx;

  useEffect(() => {
    if (!isPlaying || hotspots.length <= 1) return;
    const timer = window.setInterval(() => {
      const next = (safeIdxRef.current + 1) % hotspots.length;
      setActiveIdx(next);
      onSelectIndexRef.current?.(next);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, hotspots.length]);

  // Attach non-passive wheel listener so mouse-wheel zoom never scrolls the page
  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.25 : -0.25;
      setZoom((prev) => {
        const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prev + delta).toFixed(2))));
        if (next <= 1) setPan({ x: 0, y: 0 });
        return next;
      });
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const focusRegion = (xPct: number, yPct: number, targetZoom: number) => {
    const stage = stageRef.current;
    if (!stage || targetZoom <= 1) {
      setZoom(1);
      setPan({ x: 0, y: 0 });
      return;
    }
    const rect = stage.getBoundingClientRect();
    const w = rect.width / zoom;
    const h = rect.height / zoom;
    setZoom(targetZoom);
    setPan({
      x: -((xPct / 100 - 0.5) * w * targetZoom),
      y: -((yPct / 100 - 0.5) * h * targetZoom),
    });
  };

  const getTargetZoom = (spot?: ImageHotspot) => {
    if (!spot?.svgRegion) return 1.9;
    if (spot.svgRegion.type === "rect") {
      const ratio = 1600 / Math.max(spot.svgRegion.w, 320);
      return Math.min(2.6, Math.max(1.65, Number((ratio * 0.72).toFixed(2))));
    }
    if (spot.svgRegion.type === "circle") {
      const ratio = 900 / Math.max(spot.svgRegion.r * 2, 120);
      return Math.min(2.6, Math.max(1.75, Number((ratio * 0.55).toFixed(2))));
    }
    return 1.9;
  };

  useEffect(() => {
    if (!didMountRef.current) {
      didMountRef.current = true;
      return;
    }
    if (!autoFocusZoom || !active) return;
    focusRegion(active.x, active.y, getTargetZoom(active));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [safeIdx, autoFocusZoom]);

  const selectHotspot = (idx: number) => {
    setActiveIdx(idx);
    setIsPlaying(false);
    onSelectIndexRef.current?.(idx);
    if (autoFocusZoom && hotspots[idx]) {
      focusRegion(hotspots[idx].x, hotspots[idx].y, getTargetZoom(hotspots[idx]));
    }
  };

  const goPrev = () => {
    setIsPlaying(false);
    const next = (safeIdx - 1 + hotspots.length) % hotspots.length;
    setActiveIdx(next);
    onSelectIndexRef.current?.(next);
    if (autoFocusZoom && hotspots[next]) {
      focusRegion(hotspots[next].x, hotspots[next].y, getTargetZoom(hotspots[next]));
    }
  };

  const goNext = () => {
    setIsPlaying(false);
    const next = (safeIdx + 1) % hotspots.length;
    setActiveIdx(next);
    onSelectIndexRef.current?.(next);
    if (autoFocusZoom && hotspots[next]) {
      focusRegion(hotspots[next].x, hotspots[next].y, getTargetZoom(hotspots[next]));
    }
  };

  const zoomIn = () => {
    setZoom((z) => Math.min(MAX_ZOOM, Number((z + 0.4).toFixed(2))));
  };

  const zoomOut = () => {
    setZoom((z) => {
      const next = Math.max(MIN_ZOOM, Number((z - 0.4).toFixed(2)));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current) return;
    dragStartRef.current = null;
    setIsDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-col justify-center gap-2">
      {/* Compact Interactive Controls */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[13.5px] font-bold text-[var(--color-ink)]">
            {title}
          </span>
          {zoom > 1 && (
            <span className="rounded bg-[var(--color-brand-light)] px-1.5 py-0.5 text-[11.5px] font-bold text-[var(--color-brand)]">
              {Math.round(zoom * 100)}%
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {isGeoMap && (
            <>
              {/* Animated Subcontinent / WB Zoom Presets */}
              <div className="mr-1 flex items-center rounded-md border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => {
                    setAutoFocusZoom(false);
                    resetView();
                  }}
                  className={`rounded px-1.5 py-0.5 transition ${
                    zoom <= 1.05
                      ? "bg-[#164253] text-white"
                      : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                  }`}
                >
                  Full
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAutoFocusZoom(false);
                    focusRegion(26, 54, 1.85);
                  }}
                  className="rounded px-1.5 py-0.5 text-[var(--color-ink-muted)] transition hover:text-[var(--color-ink)]"
                  title="Smooth zoom to Indian Subcontinent"
                >
                  India
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAutoFocusZoom(false);
                    focusRegion(74, 54, 1.85);
                  }}
                  className="rounded px-1.5 py-0.5 text-[var(--color-ink-muted)] transition hover:text-[var(--color-ink)]"
                  title="Smooth zoom to West Bengal"
                >
                  WB
                </button>
              </div>

              {/* Cartographic Map Version / Style Switcher */}
              <div className="mr-1 flex items-center rounded-md border border-[var(--color-border-soft)] bg-[var(--color-surface-warm)] p-0.5 text-[11px] font-semibold">
                {(
                  [
                    { id: "classic", label: "Classic" },
                    { id: "relief", label: "Relief" },
                    { id: "hydro", label: "Hydro" },
                    { id: "slate", label: "Slate" },
                  ] as const
                ).map((st) => (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => setMapStyle(st.id)}
                    className={`rounded px-1.5 py-0.5 transition ${
                      mapStyle === st.id
                        ? "bg-[var(--color-brand)] text-white"
                        : "text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                    }`}
                    title={`Switch to ${st.label} map version`}
                  >
                    {st.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {hotspots.length > 0 && (
            <button
              type="button"
              onClick={() => {
                const next = !autoFocusZoom;
                setAutoFocusZoom(next);
                if (next && active) {
                  focusRegion(active.x, active.y, 1.9);
                } else {
                  resetView();
                }
              }}
              className={`rounded-md border px-2 py-1 text-[11.5px] font-semibold transition ${
                autoFocusZoom
                  ? "border-[var(--color-brand)] bg-[var(--color-brand-light)] text-[var(--color-brand)]"
                  : "border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
              }`}
              title="Automatically zoom & pan to active hotspot"
            >
              Auto-Zoom
            </button>
          )}

          {hotspots.length > 1 && (
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className={`inline-flex items-center gap-1 rounded-md border px-2 py-1 text-[12px] font-semibold transition ${
                isPlaying
                  ? "border-[var(--tree-topic-0-border)] bg-[var(--tree-topic-0-bg)] text-[var(--tree-topic-0-text)]"
                  : "border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
              }`}
              title={isPlaying ? "Pause guided tour" : "Auto-play guided tour"}
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3 w-3" />
                  <span>Touring</span>
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" />
                  <span>Tour</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={zoomOut}
            disabled={zoom <= MIN_ZOOM}
            aria-label="Zoom out"
            title="Zoom out (or scroll down)"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-ink)] disabled:opacity-40"
          >
            <ZoomOut className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={zoomIn}
            disabled={zoom >= MAX_ZOOM}
            aria-label="Zoom in"
            title="Zoom in (or scroll up)"
            className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-border-soft)] bg-[var(--color-surface)] text-[var(--color-ink-muted)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-ink)] disabled:opacity-40"
          >
            <ZoomIn className="h-4 w-4" />
          </button>

          {(zoom > 1 || pan.x !== 0 || pan.y !== 0) && (
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset zoom and pan"
              title="Reset zoom & pan"
              className="inline-flex h-7 items-center gap-1 rounded-md border border-[var(--color-border-soft)] bg-[var(--color-surface)] px-2 text-[11.5px] font-semibold text-[var(--color-ink-muted)] transition hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Responsive Container-Matched Pan & Zoom Canvas */}
      <div
        ref={viewportRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={() => {
          if (zoom > 1) {
            resetView();
          } else {
            setZoom(2);
          }
        }}
        style={{ containerType: "size" }}
        className={`relative flex min-h-0 w-full flex-1 items-center justify-center overflow-hidden rounded-xl border border-[var(--color-border-soft)] bg-[#f7f5ee] shadow-xs touch-none select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          ref={stageRef}
          className={`relative ${
            isDragging ? "" : "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          }`}
          style={{
            width: "min(100cqw, calc(100cqh * 16 / 9))",
            height: "min(100cqh, calc(100cqw * 9 / 16))",
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transformOrigin: "center center",
          }}
        >
          <img
            key={`${imageSrc}-${mapStyle}`}
            src={imageSrc}
            alt={imageAlt}
            className={`animate-sfj-map-reveal h-full w-full object-contain select-none transition-[filter] duration-300 ${
              mapStyle === "relief"
                ? "contrast-[1.09] saturate-[1.22] sepia-[0.08]"
                : mapStyle === "hydro"
                ? "hue-rotate-[-8deg] saturate-[1.18] contrast-[1.07]"
                : mapStyle === "slate"
                ? "invert-[0.92] hue-rotate-180 contrast-[1.06]"
                : ""
            }`}
            draggable={false}
          />

          {/* Non-obstructing Interactive SVG Overlay Layer (1600x900) */}
          <svg
            viewBox="0 0 1600 900"
            className="absolute inset-0 h-full w-full"
            role="img"
            aria-label={`Interactive regions for ${title}`}
          >
            {hotspots.map((spot, idx) => {
              const isActive = idx === safeIdx;
              return (
                <g
                  key={spot.id}
                  onClick={(e) => {
                    e.stopPropagation();
                    selectHotspot(idx);
                  }}
                  style={{ animationDelay: `${idx * 90}ms` }}
                  className="animate-sfj-pin-pop cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Inspect ${spot.label}`}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectHotspot(idx);
                    }
                  }}
                >
                  {spot.svgRegion?.type === "rect" && (
                    <rect
                      x={spot.svgRegion.x}
                      y={spot.svgRegion.y}
                      width={spot.svgRegion.w}
                      height={spot.svgRegion.h}
                      rx={spot.svgRegion.rx ?? 22}
                      fill="transparent"
                      stroke="none"
                    />
                  )}

                  {spot.svgRegion?.type === "circle" && (
                    <circle
                      cx={spot.svgRegion.cx}
                      cy={spot.svgRegion.cy}
                      r={spot.svgRegion.r}
                      fill="transparent"
                      stroke="none"
                    />
                  )}

                  {spot.svgRegion?.type === "polygon" && (
                    <polygon
                      points={spot.svgRegion.points}
                      fill="transparent"
                      stroke="none"
                    />
                  )}

                </g>
              );
            })}
          </svg>
        </div>

        {/* Subtle pan/zoom hint */}
        <div className="pointer-events-none absolute right-2 bottom-2 rounded-md bg-white/85 px-2 py-0.5 text-[11.5px] font-medium text-[var(--color-ink-muted)] shadow-xs backdrop-blur-xs">
          Scroll to zoom • Drag to pan
        </div>

        {/* Tour progress bar */}
        {isPlaying && hotspots.length > 1 && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 bg-[var(--color-border-soft)]/60">
            <div
              key={safeIdx}
              className="h-full bg-[var(--tree-topic-0-strong)]"
              style={{
                animation: "sfj-tour-progress 4.5s linear forwards",
              }}
            />
          </div>
        )}
      </div>

      {/* Hotspot Selector Pills + Active Detail Card */}
      {active && (
        <div className="shrink-0 rounded-xl border border-[var(--color-border-soft)] bg-[var(--color-surface)] p-2.5 shadow-xs">
          {hotspots.length > 1 && (
            <div className="mb-2 flex items-center justify-between gap-1.5">
              <div className="flex flex-wrap items-center gap-1">
                {hotspots.map((spot, idx) => {
                  const isActive = idx === safeIdx;
                  return (
                    <button
                      key={spot.id}
                      type="button"
                      onClick={() => selectHotspot(idx)}
                      className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11.5px] font-semibold transition ${
                        isActive
                          ? "bg-[#164253] text-white"
                          : "bg-[var(--color-surface-warm)] text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                      }`}
                    >
                      <span>{idx + 1}.</span>
                      <span className="max-w-[150px] truncate">{spot.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex shrink-0 items-center gap-0.5">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous section"
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-border-soft)] text-[var(--color-ink-muted)] hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next section"
                  className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--color-border-soft)] text-[var(--color-ink-muted)] hover:border-[var(--color-brand)] hover:text-[var(--color-ink)]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          <div key={active.id} className="space-y-1">
            <div
              className="animate-sfj-card-rise flex flex-wrap items-center gap-1.5"
              style={{ animationDelay: "0ms" }}
            >
              <span className="text-[13.5px] font-bold text-[var(--color-ink)]">
                {active.label}
              </span>
              {active.badge && (
                <span className="rounded bg-[var(--color-brand-light)] px-2 py-0.5 text-[11.5px] font-semibold text-[var(--color-brand)]">
                  {active.badge}
                </span>
              )}
            </div>
            <p
              className="animate-sfj-card-rise text-[13px] leading-relaxed text-[var(--color-ink-muted)]"
              style={{ animationDelay: "65ms" }}
            >
              {active.description}
            </p>
            {active.examTip && (
              <div
                className="animate-sfj-card-rise flex items-start gap-1.5 rounded-lg bg-[var(--tree-topic-0-bg)] px-2.5 py-1.5 text-[12px] font-medium text-[var(--tree-topic-0-text)]"
                style={{ animationDelay: "130ms" }}
              >
                <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span>{active.examTip}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
