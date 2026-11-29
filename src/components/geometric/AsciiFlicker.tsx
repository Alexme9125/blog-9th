"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./GeometricMotion.module.css";

export type AsciiFlickerVariant = "binary" | "code" | "chevrons";

export interface AsciiFlickerProps {
  rows?: number;
  cols?: number;
  variant?: AsciiFlickerVariant;
  paused?: boolean;
  className?: string;
  seed?: number;
  intervalMs?: number;
}

const CHARSETS: Record<AsciiFlickerVariant, readonly string[]> = {
  // Strongly weighted toward crisp "0" and "-" telemetry ticks
  binary: ["0", "-", "-", "0", "-", "0", "-", "0", "-", "1"],
  code: ["0", "-", "0", "-", "/", "+", "0", "-", "1", "-"],
  chevrons: [">", "-", "^", "0", "-", ">", "^", "/", "-", "0"],
};

function buildDeterministicGrid(
  rows: number,
  cols: number,
  variant: AsciiFlickerVariant,
  seed: number,
): string[] {
  const palette = CHARSETS[variant];
  const total = rows * cols;
  const cells = new Array<string>(total);
  for (let i = 0; i < total; i += 1) {
    const r = Math.floor(i / cols);
    const c = i % cols;
    const hash = Math.abs((r * 37 + c * 19 + seed * 53 + i * 7) % palette.length);
    cells[i] = palette[hash];
  }
  return cells;
}

function nextPrng(state: number): number {
  // Mulberry-style lightweight 32-bit deterministic PRNG step
  const next = (Math.imul(state ^ (state >>> 15), 1 | state) + 0x6d2b79f5) | 0;
  return next ^ (next >>> 14);
}

export function AsciiFlicker({
  rows = 1,
  cols = 8,
  variant = "binary",
  paused = false,
  className,
  seed = 1,
  intervalMs = 175,
}: AsciiFlickerProps) {
  const safeRows = Math.max(1, Math.min(rows, 8));
  const safeCols = Math.max(2, Math.min(cols, 32));
  const rootRef = useRef<HTMLSpanElement>(null);
  const prngRef = useRef<number>(seed * 9781 + safeRows * 31 + safeCols * 17);

  const initialGrid = useMemo(
    () => buildDeterministicGrid(safeRows, safeCols, variant, seed),
    [safeRows, safeCols, variant, seed],
  );

  const [state, setState] = useState<{
    key: string;
    cells: string[];
    hotIndex: number;
  }>(() => ({
    key: `${safeRows}:${safeCols}:${variant}:${seed}`,
    cells: initialGrid,
    hotIndex: -1,
  }));

  const [inView, setInView] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  const configKey = `${safeRows}:${safeCols}:${variant}:${seed}`;
  const activeCells = state.key === configKey ? state.cells : initialGrid;
  const activeHotIndex =
    state.key === configKey && !reducedMotion ? state.hotIndex : -1;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.02 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => {
      setReducedMotion(event.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (paused || !inView || reducedMotion) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const palette = CHARSETS[variant];
    const total = safeRows * safeCols;
    const flipsPerTick = Math.max(1, Math.min(3, Math.ceil(total / 8)));
    const safeInterval = Math.max(120, Math.min(intervalMs, 320));

    const timer = window.setInterval(() => {
      setState((prev) => {
        const base =
          prev.key === configKey ? prev.cells.slice() : initialGrid.slice();
        let hot = -1;
        for (let k = 0; k < flipsPerTick; k += 1) {
          prngRef.current = nextPrng(prngRef.current);
          const idx = Math.abs(prngRef.current) % total;
          prngRef.current = nextPrng(prngRef.current);
          const nextChar = palette[Math.abs(prngRef.current) % palette.length];
          base[idx] =
            nextChar === base[idx] ? (base[idx] === "0" ? "-" : "0") : nextChar;
          if (k === 0) hot = idx;
        }
        return { key: configKey, cells: base, hotIndex: hot };
      });
    }, safeInterval);

    return () => window.clearInterval(timer);
  }, [
    paused,
    inView,
    reducedMotion,
    variant,
    safeRows,
    safeCols,
    intervalMs,
    configKey,
    initialGrid,
  ]);

  const rootClass = [
    styles.asciiRoot,
    safeRows === 1 ? styles.asciiInline : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <span ref={rootRef} className={rootClass} aria-hidden="true">
      {Array.from({ length: safeRows }, (_, r) => (
        <span key={r} className={styles.asciiRow}>
          {Array.from({ length: safeCols }, (_, c) => {
            const idx = r * safeCols + c;
            const ch = activeCells[idx] ?? "-";
            const isHot = idx === activeHotIndex && !paused && inView;
            const cellClass = isHot
              ? styles.asciiHot
              : ch === "0"
                ? styles.asciiZero
                : ch === "-"
                  ? styles.asciiDash
                  : styles.asciiMark;
            return (
              <span key={c} className={`${styles.asciiCell} ${cellClass}`}>
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </span>
  );
}
