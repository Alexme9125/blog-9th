import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AsciiFlicker } from "./AsciiFlicker";
import styles from "./GeometricSplitPoster.module.css";

const LITERARY_DEFAULT_DESCRIPTIONS = new Set([
  "一处连接想象与求知的交汇点。",
  "一处连接想象与求知的交汇点。我们谈论动画与故事，也探索自然、社会与智能，在不同学科之间寻找新的可能。",
]);

export function GeometricSplitPoster({
  siteName = "Darwin动漫社",
  description,
}: {
  siteName?: string;
  description?: string;
}) {
  const trimmedDescription = description?.trim() ?? "";
  const bodyCopy =
    trimmedDescription && !LITERARY_DEFAULT_DESCRIPTIONS.has(trimmedDescription)
      ? trimmedDescription
      : "发布社团文章、成员介绍与招新信息，围绕 ACGN、自然科学、人文与人工智能开展交流。";
  const displayName =
    siteName === "Darwin动漫社" ? "Darwin 动漫社" : siteName;

  return (
    <section className={styles.band} aria-label="社团信息与入口">
      {/* Continuous 1px diagonal hairline slicing across the Void / Ochre boundary */}
      <svg
        className={styles.seamArt}
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <line
          x1="0"
          y1="380"
          x2="1440"
          y2="132"
          stroke="#FFFFFF"
          strokeWidth="1.15"
          opacity="0.72"
          vectorEffect="non-scaling-stroke"
        />
      </svg>

      {/* Oversized vertical rotated display serif straddling the split seam */}
      <div className={styles.seamType} aria-hidden="true">
        <span>DARWIN</span>
      </div>

      <div className={styles.grid}>
        {/* Left 62% — Pitch Obsidian Void with kinetic annular sector art */}
        <div className={styles.voidHalf}>
          <div className={styles.halftone} aria-hidden="true" />
          <svg
            className={styles.monumentSvg}
            viewBox="0 0 380 340"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="198" cy="172" r="128" stroke="#F2F4F7" strokeWidth="0.85" opacity="0.24" />
            <g className={styles.posterRingSpin}>
              <circle
                cx="198"
                cy="172"
                r="92"
                stroke="#1644B8"
                strokeWidth="1.2"
                strokeDasharray="6 6"
                opacity="0.74"
              />
            </g>
            <g className={styles.posterSectorSweep}>
              <path
                d="M286 102 A 112 112 0 0 1 278 250"
                stroke="#D62B22"
                strokeWidth="13"
                strokeLinecap="butt"
                opacity="0.78"
              />
            </g>
            <g className={styles.posterCounterSweep}>
              <path
                d="M110 242 A 112 112 0 0 1 118 94"
                stroke="#1644B8"
                strokeWidth="9"
                strokeLinecap="butt"
                opacity="0.62"
              />
            </g>
            <path d="M138 66h120v16H138zM152 82h18v182h-18zM189 82h18v182h-18zM226 82h18v182h-18z" fill="#1644B8" opacity="0.32" />
            <path d="M68 258h244" stroke="#F2F4F7" strokeWidth="0.9" opacity="0.4" />
            <path
              d="M96 196 L101 218 L123 223 L101 228 L96 250 L91 228 L69 223 L91 218 Z"
              fill="#FFFFFF"
            />
          </svg>

          <div className={styles.voidContent}>
            <div className={styles.badgeRow}>
              <span className={styles.badgeWhite}>03</span>
              <span className={styles.badgeCode}>关于社团</span>
              <AsciiFlicker
                rows={1}
                cols={8}
                variant="binary"
                seed={17}
                className={styles.voidFlicker}
              />
            </div>

            <h2>{displayName}</h2>

            <p>{bodyCopy}</p>

            <div className={styles.voidActions}>
              <Link href="/members" className={styles.voidPrimary}>
                <span>认识主要成员</span>
                <ArrowUpRight size={15} />
              </Link>
              <Link href="/about" className={styles.voidSecondary}>
                <span>关于社团</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>

        {/* Right 38% — Matte Architectural Ochre-Gold Metadata Table */}
        <div className={styles.ochreHalf}>
          <div className={styles.ochreHalftone} aria-hidden="true" />
          <div className={styles.ochreStar} aria-hidden="true">
            ✦
          </div>

          <div className={styles.ochreContent}>
            <div className={styles.ochreTop}>
              <div>
                <span>社团信息</span>
                <strong>DARWIN</strong>
              </div>
              <AsciiFlicker
                rows={1}
                cols={8}
                variant="binary"
                seed={23}
                className={styles.ochreFlicker}
              />
            </div>

            <dl className={styles.specTable}>
              <div>
                <dt>
                  <span>主题</span>
                </dt>
                <dd>科学与人文 · 幻想中的未来</dd>
              </div>
              <div>
                <dt>
                  <span>方向</span>
                </dt>
                <dd>ACGN / 自然科学 / 计算机与 AI / 人文</dd>
              </div>
              <div>
                <dt>
                  <span>内容</span>
                </dt>
                <dd>社团文章 · 成员名录 · 邮件订阅</dd>
              </div>
            </dl>

            <div className={styles.ochreCtas}>
              <Link href="/join" className={styles.ochreBtnDark}>
                <span>申请加入社团</span>
                <ArrowUpRight size={15} />
              </Link>
              <Link href="/subscribe" className={styles.ochreBtnOutline}>
                <span>订阅社团邮件</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
