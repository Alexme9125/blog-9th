"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import styles from "./GeometricTransition.module.css";

type TransitionPhase = "idle" | "intro" | "cover" | "hold" | "reveal";
type WipeMode = "full" | "quick";

const COVER_FULL_MS = 175;
const COVER_QUICK_MS = 130;
const REVEAL_FULL_MS = 245;
const REVEAL_QUICK_MS = 190;
const INTRO_MS = 320;
const FALLBACK_MAX_MS = 620;

const SCAN_FRAMES = [
  "0-00--0-",
  "-0--00-0",
  "00-0---0",
  "--0-00-0",
  "0--0-00-",
  "-00--0-0",
] as const;

const EXCLUDED_PATHS = new Set(["/rss.xml", "/sitemap.xml"]);

function isReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function shouldSkipPath(pathname: string): boolean {
  return (
    pathname === "/admin" ||
    pathname.startsWith("/admin/") ||
    pathname.startsWith("/api/") ||
    EXCLUDED_PATHS.has(pathname)
  );
}

function RouteChangeObserver({
  onRouteChange,
}: {
  onRouteChange: (routeKey: string) => void;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const routeKey = `${pathname}?${searchParams.toString()}`;

  useEffect(() => {
    onRouteChange(routeKey);
  }, [routeKey, onRouteChange]);

  return null;
}

export function GeometricTransitionProvider({
  children,
}: {
  children: ReactNode;
}) {
  const router = useRouter();
  const [phase, setPhase] = useState<TransitionPhase>("idle");
  const [mode, setMode] = useState<WipeMode>("full");
  const [runId, setRunId] = useState(0);
  const [wipeCount, setWipeCount] = useState(0);
  const [scanFrame, setScanFrame] = useState(0);

  const phaseRef = useRef<TransitionPhase>("idle");
  const modeRef = useRef<WipeMode>("full");
  const didIntroRef = useRef(false);
  const currentRouteKeyRef = useRef("");
  const sourceRouteKeyRef = useRef("");
  const pendingHrefRef = useRef<string | null>(null);

  const coverTimerRef = useRef<number | null>(null);
  const fallbackTimerRef = useRef<number | null>(null);
  const revealTimerRef = useRef<number | null>(null);
  const settleRafRef = useRef<number | null>(null);
  const settleRafInnerRef = useRef<number | null>(null);
  const introRafRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (coverTimerRef.current !== null) {
      window.clearTimeout(coverTimerRef.current);
      coverTimerRef.current = null;
    }
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (revealTimerRef.current !== null) {
      window.clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
    if (settleRafRef.current !== null) {
      window.cancelAnimationFrame(settleRafRef.current);
      settleRafRef.current = null;
    }
    if (settleRafInnerRef.current !== null) {
      window.cancelAnimationFrame(settleRafInnerRef.current);
      settleRafInnerRef.current = null;
    }
    if (introRafRef.current !== null) {
      window.cancelAnimationFrame(introRafRef.current);
      introRafRef.current = null;
    }
  }, []);

  const beginReveal = useCallback(
    (wipeMode: WipeMode) => {
      clearTimers();
      pendingHrefRef.current = null;
      phaseRef.current = "reveal";
      setPhase("reveal");
      const revealMs =
        wipeMode === "quick" ? REVEAL_QUICK_MS : REVEAL_FULL_MS;
      revealTimerRef.current = window.setTimeout(() => {
        revealTimerRef.current = null;
        if (phaseRef.current === "reveal") {
          phaseRef.current = "idle";
          setPhase("idle");
        }
      }, revealMs);
    },
    [clearTimers],
  );

  const scheduleFallback = useCallback(() => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
    }
    fallbackTimerRef.current = window.setTimeout(() => {
      fallbackTimerRef.current = null;
      if (phaseRef.current === "hold") {
        beginReveal(modeRef.current);
      }
    }, FALLBACK_MAX_MS);
  }, [beginReveal]);

  const startTransition = useCallback(
    (href: string, wipeMode: WipeMode) => {
      if (phaseRef.current === "cover") {
        pendingHrefRef.current = href;
        modeRef.current = wipeMode;
        return;
      }

      if (phaseRef.current === "hold") {
        pendingHrefRef.current = href;
        modeRef.current = wipeMode;
        sourceRouteKeyRef.current = currentRouteKeyRef.current;
        router.push(href);
        scheduleFallback();
        return;
      }

      clearTimers();
      pendingHrefRef.current = href;
      modeRef.current = wipeMode;
      sourceRouteKeyRef.current = currentRouteKeyRef.current;
      phaseRef.current = "cover";
      setMode(wipeMode);
      setWipeCount((count) => (count + 1) % 100);
      setRunId((id) => id + 1);
      setPhase("cover");

      const coverMs = wipeMode === "quick" ? COVER_QUICK_MS : COVER_FULL_MS;
      coverTimerRef.current = window.setTimeout(() => {
        coverTimerRef.current = null;
        const targetHref = pendingHrefRef.current;
        if (!targetHref) {
          beginReveal(modeRef.current);
          return;
        }
        phaseRef.current = "hold";
        setPhase("hold");
        router.push(targetHref);
        scheduleFallback();
      }, coverMs);
    },
    [beginReveal, clearTimers, router, scheduleFallback],
  );

  const handleRouteChange = useCallback(
    (routeKey: string) => {
      const previousKey = currentRouteKeyRef.current;
      currentRouteKeyRef.current = routeKey;
      if (
        phaseRef.current === "hold" &&
        (routeKey !== sourceRouteKeyRef.current || routeKey !== previousKey)
      ) {
        if (fallbackTimerRef.current !== null) {
          window.clearTimeout(fallbackTimerRef.current);
          fallbackTimerRef.current = null;
        }
        settleRafRef.current = window.requestAnimationFrame(() => {
          settleRafRef.current = null;
          settleRafInnerRef.current = window.requestAnimationFrame(() => {
            settleRafInnerRef.current = null;
            if (phaseRef.current === "hold") {
              beginReveal(modeRef.current);
            }
          });
        });
      }
    },
    [beginReveal],
  );

  // Fast reveal-only curtain entrance on initial mount
  useEffect(() => {
    if (didIntroRef.current) return;
    if (isReducedMotion()) {
      didIntroRef.current = true;
      return;
    }

    introRafRef.current = window.requestAnimationFrame(() => {
      introRafRef.current = null;
      if (didIntroRef.current || phaseRef.current !== "idle") return;
      didIntroRef.current = true;
      phaseRef.current = "intro";
      modeRef.current = "full";
      setMode("full");
      setRunId((id) => id + 1);
      setPhase("intro");
      revealTimerRef.current = window.setTimeout(() => {
        revealTimerRef.current = null;
        if (phaseRef.current === "intro") {
          phaseRef.current = "idle";
          setPhase("idle");
        }
      }, INTRO_MS);
    });

    return () => {
      if (introRafRef.current !== null) {
        window.cancelAnimationFrame(introRafRef.current);
        introRafRef.current = null;
      }
    };
  }, []);

  // Cleanup all timers on unmount
  useEffect(() => {
    return () => {
      clearTimers();
    };
  }, [clearTimers]);

  // Live 0 / - scan strip flicker ONLY while overlay is active
  useEffect(() => {
    if (phase === "idle") return;
    const interval = window.setInterval(() => {
      setScanFrame((frame) => (frame + 1) % SCAN_FRAMES.length);
    }, 55);
    return () => window.clearInterval(interval);
  }, [phase]);

  // Capture internal same-origin link clicks + respond to reduced-motion & popstate
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        clearTimers();
        pendingHrefRef.current = null;
        phaseRef.current = "idle";
        setPhase("idle");
      }
    };

    const handlePopState = () => {
      if (phaseRef.current === "cover") {
        clearTimers();
        pendingHrefRef.current = null;
        phaseRef.current = "idle";
        setPhase("idle");
      }
    };

    const handleClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        mediaQuery.matches
      ) {
        return;
      }

      const target = event.target;
      if (!(target instanceof Element)) return;

      const anchor = target.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;

      // Only intercept links inside the public geometric edition shell
      if (!anchor.closest('[data-site-edition="geometric"]')) return;

      if (
        anchor.hasAttribute("download") ||
        anchor.hasAttribute("data-no-transition")
      ) {
        return;
      }

      const targetAttr = anchor.getAttribute("target");
      if (targetAttr && targetAttr !== "_self") return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      let destination: URL;
      let current: URL;
      try {
        destination = new URL(anchor.href, window.location.href);
        current = new URL(window.location.href);
      } catch {
        return;
      }

      if (
        (destination.protocol !== "http:" &&
          destination.protocol !== "https:") ||
        destination.origin !== current.origin
      ) {
        return;
      }

      if (shouldSkipPath(destination.pathname)) return;

      const samePath = destination.pathname === current.pathname;
      const sameSearch = destination.search === current.search;

      // Pure hash jump or identical path+search: let browser / Next.js handle natively
      if (samePath && sameSearch) return;

      event.preventDefault();

      const nextHref = `${destination.pathname}${destination.search}${destination.hash}`;
      const wipeMode: WipeMode = samePath ? "quick" : "full";
      startTransition(nextHref, wipeMode);
    };

    document.addEventListener("click", handleClick, true);
    window.addEventListener("popstate", handlePopState);
    mediaQuery.addEventListener("change", handleMediaChange);

    return () => {
      document.removeEventListener("click", handleClick, true);
      window.removeEventListener("popstate", handlePopState);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [clearTimers, startTransition]);

  const phaseClass =
    phase === "cover"
      ? styles.phaseCover
      : phase === "hold"
        ? styles.phaseHold
        : phase === "reveal"
          ? styles.phaseReveal
          : phase === "intro"
            ? styles.phaseIntro
            : "";

  const scanLabel = `${SCAN_FRAMES[scanFrame]} // ${String(wipeCount).padStart(2, "0")}`;

  return (
    <>
      <Suspense fallback={null}>
        <RouteChangeObserver onRouteChange={handleRouteChange} />
      </Suspense>
      {children}
      {phase !== "idle" && (
        <div
          key={runId}
          className={`${styles.stage} ${phaseClass} ${mode === "quick" ? styles.quick : ""}`}
          data-transition-phase={phase}
          aria-hidden="true"
        >
          <div className={`${styles.band} ${styles.bandVoid}`} />
          <div className={`${styles.band} ${styles.bandCobalt}`} />
          <div className={`${styles.band} ${styles.bandVermilion}`} />
          <div className={`${styles.band} ${styles.bandOchre}`} />

          <svg
            className={styles.hairlines}
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            fill="none"
            focusable="false"
          >
            <line
              x1="0"
              y1="74"
              x2="100"
              y2="24"
              stroke="#FFFFFF"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="63"
              x2="100"
              y2="63"
              stroke="#FFFFFF"
              strokeOpacity="0.45"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          <div className={styles.scanStrip}>
            <span className={styles.scanDot} />
            <span className={styles.scanCode}>{scanLabel}</span>
          </div>
        </div>
      )}
    </>
  );
}
