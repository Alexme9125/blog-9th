"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import { AsciiFlicker } from "./AsciiFlicker";
import { DecodeText } from "./DecodeText";
import styles from "./GeometricHero.module.css";

const LITERARY_DEFAULT_DESCRIPTIONS = new Set([
  "一处连接想象与求知的交汇点。",
  "一处连接想象与求知的交汇点。我们谈论动画与故事，也探索自然、社会与智能，在不同学科之间寻找新的可能。",
]);

export function GeometricHero({
  slogan,
  name = "Darwin动漫社",
  description,
}: {
  slogan: string;
  name?: string;
  description?: string;
}) {
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const [replayCount, setReplayCount] = useState(0);
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const media = window.matchMedia(
      "(hover: hover) and (prefers-reduced-motion: no-preference)",
    );
    const move = (e: PointerEvent) => {
      if (!media.matches || paused) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty(
        "--px",
        `${((e.clientX - r.left - r.width / 2) / r.width) * 14}px`,
      );
      el.style.setProperty(
        "--py",
        `${((e.clientY - r.top - r.height / 2) / r.height) * 14}px`,
      );
    };
    const reset = () => {
      el.style.setProperty("--px", "0px");
      el.style.setProperty("--py", "0px");
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    if (paused) reset();
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [paused]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { threshold: 0.08 },
    );
    if (root.current) observer.observe(root.current);
    return () => observer.disconnect();
  }, []);

  const isPaused = paused || !visible;
  const standardSlogan = slogan === "用科学与人文创造幻想中的未来";
  const trimmedDescription = description?.trim() ?? "";
  const leadText =
    trimmedDescription && !LITERARY_DEFAULT_DESCRIPTIONS.has(trimmedDescription)
      ? trimmedDescription
      : "动画、自然科学、人文与人工智能交流及文章发布平台。";

  return (
    <section
      ref={root}
      className={`${styles.hero} ${isPaused ? styles.paused : ""}`}
      data-edition="geometric"
      data-running={String(!isPaused)}
      aria-label="社团介绍"
    >
      {/* Architectural vertical light shafts & faint drafting coordinate lattice */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.shafts} />
        <div className={styles.gridLines} />
        <span className={styles.watermark}>DARWIN</span>
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <div className={styles.plateStamp}>
            <span className={styles.stampSolid}>{name}</span>
            <span className={styles.stampCobalt} aria-hidden="true" />
            <span className={styles.stampVermilion} aria-hidden="true" />
            <span className={styles.stampMeta}>
              <DecodeText
                text="01 // 官网"
                replayKey={replayCount}
                paused={isPaused}
                showCursor
              />
            </span>
          </div>

          <h1 className={!standardSlogan ? styles.customSlogan : undefined}>
            {standardSlogan ? (
              <>
                <span className={styles.linePrimary}>用科学与人文</span>
                <span className={styles.lineSecondary}>创造幻想中的未来</span>
              </>
            ) : (
              slogan
            )}
          </h1>

          <p className={styles.lead}>{leadText}</p>

          <div className={styles.ctaRow}>
            <a href="#journal" className={styles.primaryCta}>
              <span>浏览文章</span>
              <ArrowDown size={15} strokeWidth={2} />
            </a>
            <Link href="/about" className={styles.ghostCta}>
              <span>了解社团</span>
              <ArrowUpRight size={15} strokeWidth={1.75} />
            </Link>
          </div>

          <div className={styles.disciplineStrip}>
            <div className={styles.disciplines}>
              <span>ACGN</span>
              <span>SCIENCE</span>
              <span>HUMANITIES</span>
              <span>AI</span>
            </div>
            <AsciiFlicker
              rows={1}
              cols={10}
              variant="binary"
              paused={isPaused}
              seed={3}
              className={styles.coordsFlicker}
            />
          </div>
        </div>

        <div className={styles.stageWrap}>
          <div className={styles.stageFrame}>
            <div className={styles.stageScan} aria-hidden="true" />

            <svg
              key={replayCount}
              className={styles.stageSvg}
              viewBox="0 0 640 560"
              fill="none"
              role="img"
              aria-label="社团几何视觉图版"
            >
              <defs>
                <pattern
                  id="geoHeroDots"
                  width="24"
                  height="24"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="1.5" cy="1.5" r="1" fill="#F2F4F7" opacity="0.22" />
                </pattern>
                <pattern
                  id="geoHalftone"
                  width="8"
                  height="8"
                  patternUnits="userSpaceOnUse"
                >
                  <circle cx="4" cy="4" r="1.45" fill="#F2F4F7" opacity="0.32" />
                </pattern>
                <linearGradient id="colonnadeGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#1644B8" stopOpacity="0.95" />
                  <stop offset="68%" stopColor="#1E46A6" stopOpacity="0.82" />
                  <stop offset="100%" stopColor="#C99A7E" stopOpacity="0.88" />
                </linearGradient>
                <linearGradient id="lightBeam" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
                  <stop offset="65%" stopColor="#DCE6F5" stopOpacity="0.26" />
                  <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.02" />
                </linearGradient>
                <clipPath id="geoStageClip">
                  <rect x="0" y="0" width="640" height="560" />
                </clipPath>
              </defs>

              <g clipPath="url(#geoStageClip)">
                {/* Drafting dot matrix */}
                <rect width="640" height="560" fill="url(#geoHeroDots)" />

                {/* Vertical architectural light beams */}
                <g className={styles.revealBeams}>
                  <rect x="272" y="0" width="22" height="560" fill="url(#lightBeam)" opacity="0.24" />
                  <rect x="306" y="0" width="6" height="560" fill="url(#lightBeam)" opacity="0.72" />
                  <rect x="442" y="0" width="38" height="560" fill="url(#lightBeam)" opacity="0.14" />
                </g>

                {/* Minimalist cobalt-to-sandstone colonnade abstraction */}
                <g className={styles.parallaxBack}>
                  <path
                    d="M366 138h134v22H366zM380 160h22v218h-22zM422 160h22v218h-22zM464 160h22v218h-22z"
                    fill="url(#colonnadeGrad)"
                    opacity="0.88"
                  />
                  <path
                    d="M356 132h154M356 378h168"
                    stroke="#F2F4F7"
                    strokeWidth="0.75"
                    opacity="0.32"
                  />
                </g>

                {/* Stepped halftone L-block & serrated cobalt wing blocks */}
                <g className={styles.revealBlocks}>
                  <path
                    d="M78 320h92v42h64v58H78Z"
                    fill="url(#geoHalftone)"
                    stroke="#F2F4F7"
                    strokeWidth="0.9"
                    strokeOpacity="0.45"
                  />
                  <path
                    d="M112 96h64v12h-10v10h10v12h-10v10h10v12h-10v10h10v12h-10v10h10v16h-64V96Z"
                    fill="#1644B8"
                  />
                  <path
                    d="M148 200h52v10h-8v9h8v10h-8v9h8v10h-8v9h8v23h-52V200Z"
                    fill="#1644B8"
                    opacity="0.76"
                  />
                  <path
                    d="M126 112h64v98h-64Z"
                    stroke="#F2F4F7"
                    strokeWidth="0.85"
                    opacity="0.4"
                  />
                </g>

                {/* Cascading isometric wireframe ribbon on left edge */}
                <g
                  className={styles.revealWireframe}
                  stroke="#F2F4F7"
                  strokeWidth="0.8"
                  opacity="0.42"
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((step) => {
                    const y = 52 + step * 34;
                    const x = 18 + Math.round(Math.sin(step * 0.7) * 16);
                    return (
                      <g key={step}>
                        <rect x={x} y={y} width="26" height="26" />
                        <line x1={x + 26} y1={y + 13} x2="112" y2="274" opacity="0.34" />
                      </g>
                    );
                  })}
                </g>

                {/* Primary concentric compass rings (single .orbit element for a11y/e2e) */}
                <g className={styles.orbit}>
                  <circle
                    cx="326"
                    cy="278"
                    r="196"
                    stroke="#F2F4F7"
                    strokeWidth="0.9"
                    opacity="0.48"
                  />
                  <circle
                    cx="326"
                    cy="278"
                    r="152"
                    stroke="#BA8C4F"
                    strokeWidth="0.95"
                    strokeDasharray="6 7"
                    opacity="0.78"
                  />
                  <ellipse
                    cx="326"
                    cy="278"
                    rx="232"
                    ry="112"
                    transform="rotate(-28 326 278)"
                    stroke="#F2F4F7"
                    strokeWidth="0.75"
                    opacity="0.34"
                  />
                  <circle
                    cx="326"
                    cy="82"
                    r="5.5"
                    fill="#07080B"
                    stroke="#F2F4F7"
                    strokeWidth="1.4"
                  />
                  <circle cx="496" cy="376" r="4" fill="#BA8C4F" />
                </g>

                {/* Ochre segmented annular ring sector rotating steadily counter-clockwise */}
                <g className={styles.sectorOchre}>
                  <circle
                    cx="326"
                    cy="278"
                    r="122"
                    stroke="#BA8C4F"
                    strokeWidth="6"
                    strokeDasharray="52 38 14 28 76 48 18 32"
                    opacity="0.82"
                  />
                  <circle
                    cx="326"
                    cy="278"
                    r="112"
                    stroke="#BA8C4F"
                    strokeWidth="0.9"
                    strokeDasharray="3 9"
                    opacity="0.48"
                  />
                </g>

                {/* Cobalt secondary annular sector arc — reciprocating counter-sweep */}
                <g className={styles.sectorCobalt}>
                  <path
                    d="M208 409 A 176 176 0 0 1 180 180"
                    stroke="#1644B8"
                    strokeWidth="18"
                    strokeLinecap="butt"
                    opacity="0.9"
                    className={styles.cobaltArcStroke}
                  />
                  <path
                    d="M199 418 A 189 189 0 0 1 169 172"
                    stroke="#F2F4F7"
                    strokeWidth="1"
                    opacity="0.46"
                  />
                  <rect x="144" y="272" width="12" height="12" fill="#F2F4F7" />
                </g>

                {/* Bold Vermilion annular sector + crosshair badge — reciprocating sweep */}
                <g className={styles.parallaxFront}>
                  <g className={styles.sectorVermilion}>
                    <path
                      d="M493 148 A 212 212 0 0 1 462 440"
                      stroke="#D62B22"
                      strokeWidth="26"
                      strokeLinecap="butt"
                      className={styles.arcStroke}
                    />
                    <rect x="506" y="302" width="44" height="24" fill="#FFFFFF" />
                    <path
                      d="M528 307v14M521 314h14"
                      stroke="#D62B22"
                      strokeWidth="1.8"
                    />
                  </g>
                </g>

                {/* Continuous 1px diagonal secant line & crisp 4-point star */}
                <g className={styles.revealSecant}>
                  <line
                    x1="28"
                    y1="454"
                    x2="612"
                    y2="112"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                    opacity="0.82"
                  />
                  <path
                    d="M309 258 L314 282 L338 287 L314 292 L309 316 L304 292 L280 287 L304 282 Z"
                    fill="#FFFFFF"
                  />
                  <path
                    d="M188 430 L190.5 440 L200.5 442.5 L190.5 445 L188 455 L185.5 445 L175.5 442.5 L185.5 440 Z"
                    fill="#BA8C4F"
                  />
                </g>

                {/* Minimal technical coordinate tags a 01 / b 02 / c 03 */}
                <g className={styles.revealCallouts}>
                  <path
                    d="M170 420h116v42h94"
                    stroke="#D62B22"
                    strokeWidth="1"
                  />
                  <rect
                    x="166"
                    y="416"
                    width="8"
                    height="8"
                    fill="#07080B"
                    stroke="#FFFFFF"
                    strokeWidth="1"
                  />
                  <rect
                    x="376"
                    y="458"
                    width="8"
                    height="8"
                    fill="#D62B22"
                  />

                  {/* Pin a */}
                  <line x1="176" y1="118" x2="226" y2="86" stroke="#F2F4F7" strokeWidth="0.75" opacity="0.65" />
                  <circle cx="226" cy="86" r="8" fill="#FFFFFF" />
                  <text x="226" y="89.5" textAnchor="middle" fill="#07080B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="500">
                    a
                  </text>
                  <text x="242" y="89" fill="#C9D2DF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
                    01
                  </text>

                  {/* Pin b */}
                  <line x1="482" y1="210" x2="544" y2="178" stroke="#F2F4F7" strokeWidth="0.75" opacity="0.65" />
                  <circle cx="544" cy="178" r="8" fill="#FFFFFF" />
                  <text x="544" y="181.5" textAnchor="middle" fill="#07080B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="500">
                    b
                  </text>
                  <text x="559" y="181" fill="#C9D2DF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
                    02
                  </text>

                  {/* Pin c */}
                  <circle cx="412" cy="462" r="8" fill="#FFFFFF" />
                  <text x="412" y="465.5" textAnchor="middle" fill="#07080B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="500">
                    c
                  </text>
                  <text x="428" y="465" fill="#C9D2DF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.6">
                    03
                  </text>
                </g>

                {/* Rotated vertical margin label */}
                <text
                  x="618"
                  y="280"
                  textAnchor="middle"
                  transform="rotate(90 618 280)"
                  fill="#F2F4F7"
                  opacity="0.34"
                  fontFamily="IBM Plex Mono, monospace"
                  fontSize="13"
                  letterSpacing="4.5"
                >
                  DARWIN // 01
                </text>

                {/* Outer corner crosshair marks */}
                <g stroke="#F2F4F7" strokeWidth="1" opacity="0.5">
                  <path d="M12 20h16M20 12v16M612 20h16M620 12v16M12 540h16M20 532v16M612 540h16M620 532v16" />
                </g>
              </g>
            </svg>

            {/* Embedded live 0/- telemetry matrix inside drafting corner */}
            <div className={styles.stageTelemetry} aria-hidden="true">
              <AsciiFlicker
                rows={2}
                cols={10}
                variant="binary"
                paused={isPaused}
                seed={7}
                className={styles.stageFlicker}
              />
            </div>
          </div>

          <div className={styles.stageBar}>
            <span className={styles.stageCaption}>
              <i aria-hidden="true" />
              <DecodeText
                text="01 // 几何视图"
                replayKey={replayCount}
                paused={isPaused}
                showCursor={false}
              />
            </span>
            <div className={styles.stageControls}>
              <button
                type="button"
                onClick={() => setPaused((v) => !v)}
                aria-label={paused ? "播放首屏动画" : "暂停首屏动画"}
              >
                {paused ? <Play size={12} /> : <Pause size={12} />}
                <span>{paused ? "播放" : "暂停"}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setPaused(false);
                  setReplayCount((c) => c + 1);
                }}
                aria-label="重播首屏动画"
              >
                <RotateCcw size={12} />
                <span>重播</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.ledger}>
        <div className={`container ${styles.ledgerInner}`}>
          <span className={styles.ledgerCode} aria-hidden="true">
            <AsciiFlicker
              rows={1}
              cols={12}
              variant="binary"
              paused={isPaused}
              seed={11}
            />
          </span>
          <a href="#journal" className={styles.ledgerLink}>
            查看文章 ↓
          </a>
        </div>
      </div>
    </section>
  );
}
