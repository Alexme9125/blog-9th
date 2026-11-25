"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight, Pause, Play, RotateCcw } from "lucide-react";
import styles from "./GeometricHero.module.css";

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

  const standardSlogan = slogan === "用科学与人文创造幻想中的未来";

  return (
    <section
      ref={root}
      className={`${styles.hero} ${paused || !visible ? styles.paused : ""}`}
      data-edition="geometric"
      data-running={String(!paused && visible)}
      aria-label="社团介绍"
    >
      {/* Architectural vertical light shafts & faint drafting coordinate lattice */}
      <div className={styles.backdrop} aria-hidden="true">
        <div className={styles.shafts} />
        <div className={styles.gridLines} />
        <span className={styles.watermark}>IMAGINATION</span>
      </div>

      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <div className={styles.plateStamp}>
            <span className={styles.stampSolid}>{name}</span>
            <span className={styles.stampCobalt} aria-hidden="true" />
            <span className={styles.stampVermilion} aria-hidden="true" />
            <span className={styles.stampMeta}>{"[[ OPEN JOURNAL <"}</span>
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

          <p className={styles.lead}>
            {description ||
              "在动画与科学之间，在理性与想象之间。记录我们的观察、思考，以及尚未发生的可能。"}
          </p>

          <div className={styles.ctaRow}>
            <a href="#journal" className={styles.primaryCta}>
              <span>开始探索</span>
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
            <span className={styles.coords}>DARWIN // OPEN ARCHIVE</span>
          </div>
        </div>

        <div className={styles.stageWrap}>
          <div className={styles.stageFrame}>
            <svg
              key={replayCount}
              className={styles.stageSvg}
              viewBox="0 0 640 560"
              fill="none"
              role="img"
              aria-label="由光柱、钴蓝阶梯翼块、朱红圆弧与工程辅助线构成的社团几何抽象图版"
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

                {/* Vertical architectural light beams (inspired by 01:38 & 02:53) */}
                <g className={styles.revealBeams}>
                  <rect x="272" y="0" width="22" height="560" fill="url(#lightBeam)" opacity="0.24" />
                  <rect x="306" y="0" width="6" height="560" fill="url(#lightBeam)" opacity="0.72" />
                  <rect x="442" y="0" width="38" height="560" fill="url(#lightBeam)" opacity="0.14" />
                </g>

                {/* Minimalist cobalt-to-sandstone colonnade abstraction (01:38) */}
                <g className={styles.parallaxBack}>
                  <path
                    d="M366 138h134v22H366zM380 160h22v218h-22zM422 160h22v218h-22zM464 160h22v218h-22z"
                    fill="url(#colonnadeGrad)"
                    opacity="0.88"
                  />
                  {/* Architectural pediment shadow line */}
                  <path
                    d="M356 132h154M356 378h168"
                    stroke="#F2F4F7"
                    strokeWidth="0.75"
                    opacity="0.32"
                  />
                </g>

                {/* Stepped halftone L-block (01:03 & 02:18) */}
                <g className={styles.revealBlocks}>
                  <path
                    d="M78 320h92v42h64v58H78Z"
                    fill="url(#geoHalftone)"
                    stroke="#F2F4F7"
                    strokeWidth="0.9"
                    strokeOpacity="0.45"
                  />
                  {/* Stepped serrated cobalt wing blocks (00:25) */}
                  <path
                    d="M112 96h64v12h-10v10h10v12h-10v10h10v12h-10v10h10v12h-10v10h10v16h-64V96Z"
                    fill="#1644B8"
                  />
                  <path
                    d="M148 200h52v10h-8v9h8v10h-8v9h8v10h-8v9h8v23h-52V200Z"
                    fill="#1644B8"
                    opacity="0.76"
                  />
                  {/* Crisp outline wing echo */}
                  <path
                    d="M126 112h64v98h-64Z"
                    stroke="#F2F4F7"
                    strokeWidth="0.85"
                    opacity="0.4"
                  />
                </g>

                {/* Cascading isometric wireframe ribbon on left edge (00:29) */}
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

                {/* Concentric orbital compass rings (rotates gently; pauses via .orbit) */}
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

                {/* Sweeping bold Vermilion quarter-arc + white crosshair badge (01:03 & 02:18) */}
                <g className={styles.parallaxFront}>
                  <path
                    d="M492 146 A 212 212 0 0 1 464 446"
                    stroke="#D62B22"
                    strokeWidth="26"
                    strokeLinecap="butt"
                    className={styles.arcStroke}
                  />
                  {/* Stark white crosshair plate piercing the vermilion arc */}
                  <rect x="506" y="302" width="44" height="24" fill="#FFFFFF" />
                  <path
                    d="M528 307v14M521 314h14"
                    stroke="#D62B22"
                    strokeWidth="1.8"
                  />
                </g>

                {/* Continuous 1px diagonal secant line & crisp 4-point star (03:36) */}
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
                  {/* Sharp 4-point star at optical intersection */}
                  <path
                    d="M309 258 L314 282 L338 287 L314 292 L309 316 L304 292 L280 287 L304 282 Z"
                    fill="#FFFFFF"
                  />
                  {/* Secondary smaller ochre star */}
                  <path
                    d="M188 430 L190.5 440 L200.5 442.5 L190.5 445 L188 455 L185.5 445 L175.5 442.5 L185.5 440 Z"
                    fill="#BA8C4F"
                  />
                </g>

                {/* Technical CAD callouts & lettered pins a / b / c (00:15, 00:20, 01:03) */}
                <g className={styles.revealCallouts}>
                  {/* Orthogonal stepped leader line */}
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
                  <text x="242" y="89" fill="#C9D2DF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.4">
                    OBSERVE
                  </text>

                  {/* Pin b */}
                  <line x1="482" y1="210" x2="544" y2="178" stroke="#F2F4F7" strokeWidth="0.75" opacity="0.65" />
                  <circle cx="544" cy="178" r="8" fill="#FFFFFF" />
                  <text x="544" y="181.5" textAnchor="middle" fill="#07080B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="500">
                    b
                  </text>
                  <text x="559" y="181" fill="#C9D2DF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.4">
                    REASON
                  </text>

                  {/* Pin c */}
                  <circle cx="412" cy="462" r="8" fill="#FFFFFF" />
                  <text x="412" y="465.5" textAnchor="middle" fill="#07080B" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="500">
                    c
                  </text>
                  <text x="428" y="465" fill="#C9D2DF" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" letterSpacing="1.4">
                    IMAGINE
                  </text>

                  {/* Micro chevron matrix (01:03) */}
                  <text x="78" y="458" fill="#F2F4F7" opacity="0.38" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="3">
                    {">>>>>>>"}
                  </text>
                  <text x="78" y="472" fill="#BA8C4F" opacity="0.56" fontFamily="IBM Plex Mono, monospace" fontSize="9" letterSpacing="3">
                    {"^^^^^^^"}
                  </text>
                </g>

                {/* Rotated vertical Cormorant Garamond margin label */}
                <text
                  x="618"
                  y="280"
                  textAnchor="middle"
                  transform="rotate(90 618 280)"
                  fill="#F2F4F7"
                  opacity="0.34"
                  fontFamily="Cormorant Garamond, Georgia, serif"
                  fontSize="19"
                  letterSpacing="4.5"
                >
                  DARWIN · IMAGINATION FIELD
                </text>

                {/* Outer corner crosshair marks */}
                <g stroke="#F2F4F7" strokeWidth="1" opacity="0.5">
                  <path d="M12 20h16M20 12v16M612 20h16M620 12v16M12 540h16M20 532v16M612 540h16M620 532v16" />
                </g>
              </g>
            </svg>
          </div>

          <div className={styles.stageBar}>
            <span className={styles.stageCaption}>
              <i aria-hidden="true" />
              FIG. 01 // 想象的发生场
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
                aria-label="重播首屏几何演出"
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
          <span>保持好奇 // STAY CURIOUS</span>
          <span className={styles.ledgerStar} aria-hidden="true">
            ✦
          </span>
          <a href="#journal">向下展开社团刊物 ↓</a>
        </div>
      </div>
    </section>
  );
}
