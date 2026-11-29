import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { AsciiFlicker } from "./AsciiFlicker";
import { GeometricBrand } from "./GeometricHeader";
import type { SiteSettings } from "@/lib/content/types";
import styles from "./GeometricFooter.module.css";

const LITERARY_DEFAULT_FOOTERS = new Set(["保持好奇，让想象发生。"]);

export function GeometricFooter({ settings }: { settings: SiteSettings }) {
  const trimmedFooter = settings.footer?.trim() ?? "";
  const footerNote =
    trimmedFooter && !LITERARY_DEFAULT_FOOTERS.has(trimmedFooter)
      ? trimmedFooter
      : "社团文章 · 成员名录 · 招新与邮件订阅";
  const clubSlogan = settings.slogan?.trim() || "用科学与人文创造幻想中的未来";

  return (
    <footer className={styles.footer}>
      {/* Luminous ivory-gold finale */}
      <div className={styles.lightPillars} aria-hidden="true" />
      <svg
        className={styles.arcArt}
        viewBox="0 0 640 360"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="152" cy="184" r="172" stroke="#FFFFFF" strokeWidth="1.25" opacity="0.84" />
        <g className={styles.footerRingSpin}>
          <circle
            cx="152"
            cy="184"
            r="118"
            stroke="#FFFFFF"
            strokeWidth="0.9"
            strokeDasharray="6 7"
            opacity="0.64"
          />
        </g>
        <line x1="0" y1="88" x2="430" y2="330" stroke="#FFFFFF" strokeWidth="1.15" opacity="0.8" />
        <line x1="324" y1="0" x2="324" y2="360" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.55" />
        <path
          d="M324 256 L327 268 L339 271 L327 274 L324 286 L321 274 L309 271 L321 268 Z"
          fill="#FFFFFF"
          opacity="0.88"
        />
      </svg>

      <div className={`container ${styles.top}`}>
        <div className={styles.brandCol}>
          <Link href="/">
            <GeometricBrand name={settings.name} />
          </Link>
          <p className={styles.footerNote}>{footerNote}</p>
        </div>

        <div className={styles.statement}>
          <div className={styles.statementHead}>
            <span className={styles.statementCode}>DARWIN</span>
            <AsciiFlicker
              rows={1}
              cols={8}
              variant="binary"
              seed={29}
              className={styles.footerFlicker}
            />
          </div>
          <p>{clubSlogan}</p>
        </div>

        <Link className={styles.backTop} href="#top" aria-label="回到顶部">
          <ArrowUp size={20} strokeWidth={1.75} />
        </Link>
      </div>

      <div className={styles.bottomWrap}>
        <div className={`container ${styles.bottom}`}>
          <span className={styles.copyright}>
            © {new Date().getFullYear()} {settings.name}
          </span>
          <span className={styles.motto}>ACGN / 科学 / 人文 / AI</span>
          <nav className={styles.links} aria-label="社团与服务">
            <Link href="/about">关于社团</Link>
            <Link href="/join">申请入社</Link>
            <Link href="/subscribe">邮件订阅</Link>
            <Link href="/privacy">隐私政策</Link>
            <Link href="/rss.xml">
              RSS
              <ArrowUpRight size={13} />
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
