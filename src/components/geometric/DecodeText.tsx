"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "./GeometricMotion.module.css";

const SCRAMBLE_GLYPHS = ["0", "-", "_", "#", "0", "-", "/"] as const;

export interface DecodeTextProps {
  text: string;
  trigger?: "mount" | "hover";
  replayKey?: number;
  paused?: boolean;
  showCursor?: boolean;
  speedMs?: number;
  className?: string;
}

function buildScrambleFrame(text: string, step: number, totalSteps: number): string {
  const chars = Array.from(text);
  const progress = Math.min(1, step / Math.max(1, totalSteps));
  const resolvedCount = Math.floor(progress * chars.length);

  return chars
    .map((ch, idx) => {
      if (ch === " ") return " ";
      if (idx < resolvedCount) return ch;
      if (idx <= resolvedCount + 2) {
        const glyphIdx = (step * 3 + idx * 5) % SCRAMBLE_GLYPHS.length;
        return SCRAMBLE_GLYPHS[glyphIdx];
      }
      return (step + idx) % 2 === 0 ? "0" : "-";
    })
    .join("");
}

export function DecodeText({
  text,
  trigger = "mount",
  replayKey = 0,
  paused = false,
  showCursor = true,
  speedMs = 34,
  className,
}: DecodeTextProps) {
  const [anim, setAnim] = useState<{
    source: string;
    frame: string;
    decoding: boolean;
  }>(() => ({
    source: text,
    frame: text,
    decoding: false,
  }));

  const timerRef = useRef<number | null>(null);

  const stopTimer = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  const startDecode = useCallback(() => {
    if (paused) return;
    if (
      typeof window === "undefined" ||
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    stopTimer();
    const chars = Array.from(text);
    const totalSteps = Math.max(10, Math.min(20, chars.length + 6));
    let step = 0;

    timerRef.current = window.setInterval(() => {
      step += 1;
      if (step >= totalSteps) {
        stopTimer();
        setAnim({ source: text, frame: text, decoding: false });
        return;
      }
      setAnim({
        source: text,
        frame: buildScrambleFrame(text, step, totalSteps),
        decoding: true,
      });
    }, Math.max(22, Math.min(speedMs, 70)));
  }, [paused, speedMs, stopTimer, text]);

  useEffect(() => {
    if (trigger !== "mount") return;
    if (paused) {
      stopTimer();
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const kickoff = window.setTimeout(() => {
      startDecode();
    }, 40);

    return () => {
      window.clearTimeout(kickoff);
      stopTimer();
    };
  }, [trigger, replayKey, paused, startDecode, stopTimer]);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        stopTimer();
        setAnim({ source: text, frame: text, decoding: false });
      }
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, [stopTimer, text]);

  const isDecoding = anim.source === text && anim.decoding && !paused;
  const visibleText = isDecoding ? anim.frame : text;

  const wrapClass = [styles.decodeWrap, className ?? ""]
    .filter(Boolean)
    .join(" ");

  return (
    <span
      className={wrapClass}
      onMouseEnter={trigger === "hover" ? startDecode : undefined}
      onFocus={trigger === "hover" ? startDecode : undefined}
    >
      {isDecoding ? (
        <>
          <span className={styles.srOnly}>{text}</span>
          <span className={styles.decodeText} aria-hidden="true">
            {visibleText}
          </span>
          {showCursor && (
            <span className={styles.decodeCursor} aria-hidden="true" />
          )}
        </>
      ) : (
        <span className={styles.decodeText}>{text}</span>
      )}
    </span>
  );
}
