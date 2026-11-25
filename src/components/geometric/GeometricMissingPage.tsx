import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./GeometricMissingPage.module.css";

export function GeometricMissingPage() {
  return (
    <main id="main" className={styles.wrap}>
      <svg
        className={styles.art}
        viewBox="0 0 640 420"
        fill="none"
        aria-hidden="true"
        focusable="false"
      >
        <circle cx="320" cy="210" r="154" stroke="#111318" strokeWidth="0.9" opacity="0.2" />
        <circle
          className={styles.dashedRing}
          cx="320"
          cy="210"
          r="112"
          stroke="#1644B8"
          strokeWidth="0.95"
          strokeDasharray="5 6"
          opacity="0.48"
        />
        <path
          className={styles.cobaltArc}
          d="M392.3 74 A 154 154 0 0 1 456 282.3"
          stroke="#1644B8"
          strokeWidth="14"
          opacity="0.28"
        />
        <path
          className={styles.vermilionArc}
          d="M204 143 A 134 134 0 0 0 204 277"
          stroke="#D62B22"
          strokeWidth="5"
          opacity="0.26"
        />
        <line x1="60" y1="252" x2="580" y2="74" stroke="#D62B22" strokeWidth="1" opacity="0.32" />
        <path
          d="M454 114 L457 126 L469 129 L457 132 L454 144 L451 132 L439 129 L451 126 Z"
          fill="#111318"
        />
      </svg>

      <div className={`container ${styles.content}`}>
        <div className={styles.statusLine} aria-hidden="true">
          <span className={styles.bitA}>0</span>
          <span className={styles.bitB}>-</span>
          <span className={styles.bitC}>0</span>
          <span className={styles.bitD}>-</span>
          <span className={styles.bitSep}>/</span>
          <span className={styles.bitB}>0</span>
          <span className={styles.bitA}>0</span>
          <span className={styles.bitC}>-</span>
          <span className={styles.bitD}>0</span>
        </div>
        <span className={styles.plate}>ERROR 404</span>
        <span className={styles.code}>404</span>
        <h1>页面不存在</h1>
        <p>当前访问的地址无效，或对应内容已移除。</p>
        <Link className="button" href="/">
          <span>回到首页</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}
