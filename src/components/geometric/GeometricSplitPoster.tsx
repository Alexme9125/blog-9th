import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./GeometricSplitPoster.module.css";

export function GeometricSplitPoster({
  siteName = "Darwin动漫社",
  description,
}: {
  siteName?: string;
  description?: string;
}) {
  return (
    <section className={styles.band} aria-label="社团理念与入口">
      {/* Continuous 1px diagonal hairline slicing across the Void / Ochre boundary + 4-point star (PV 03:36) */}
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
        <span>DARWIN JOURNAL</span>
      </div>

      <div className={styles.grid}>
        {/* Left 62% — Pitch Obsidian Void with geometric prism & halftone art */}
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
            <circle cx="198" cy="172" r="92" stroke="#1644B8" strokeWidth="1.1" strokeDasharray="5 6" opacity="0.7" />
            <path d="M138 66h120v16H138zM152 82h18v182h-18zM189 82h18v182h-18zM226 82h18v182h-18z" fill="#1644B8" opacity="0.32" />
            <path d="M68 258h244" stroke="#F2F4F7" strokeWidth="0.9" opacity="0.4" />
            {/* 4-point star */}
            <path
              d="M96 196 L101 218 L123 223 L101 228 L96 250 L91 228 L69 223 L91 218 Z"
              fill="#FFFFFF"
            />
          </svg>

          <div className={styles.voidContent}>
            <div className={styles.badgeRow}>
              <span className={styles.badgeWhite}>MANIFESTO</span>
              <span className={styles.badgeCode}>{"// 03 · 科学与人文"}</span>
            </div>

            <h2>
              在动画与科学之间，
              <br />
              在理性与想象之间。
            </h2>

            <p>
              {description ||
                `${siteName}是一处连接想象与求知的交汇点。我们谈论动画与叙事，也追问算法、宇宙、历史与人本身——把每一次认真发生的好奇，整理成可以传阅的记录。`}
            </p>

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

        {/* Right 38% — Matte Architectural Ochre-Gold Swiss Metadata Table */}
        <div className={styles.ochreHalf}>
          <div className={styles.ochreHalftone} aria-hidden="true" />
          <div className={styles.ochreStar} aria-hidden="true">
            ✦
          </div>

          <div className={styles.ochreContent}>
            <div className={styles.ochreTop}>
              <span>DARWIN OPEN ARCHIVE</span>
              <strong>CURIOSITY / CRAFT</strong>
            </div>

            <dl className={styles.specTable}>
              <div>
                <dt>
                  <span>THEME</span>
                </dt>
                <dd>科学与人文 · 幻想中的未来</dd>
              </div>
              <div>
                <dt>
                  <span>KEYWORDS</span>
                </dt>
                <dd>ACGN / 自然科学 / 计算机与 AI / 社会观察</dd>
              </div>
              <div>
                <dt>
                  <span>FORMAT</span>
                </dt>
                <dd>长文刊物 · 成员名录 · 邮件推送</dd>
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
