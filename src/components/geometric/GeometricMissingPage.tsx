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
        <circle cx="320" cy="210" r="112" stroke="#1644B8" strokeWidth="0.95" strokeDasharray="5 6" opacity="0.48" />
        <line x1="60" y1="252" x2="580" y2="74" stroke="#D62B22" strokeWidth="1" opacity="0.32" />
        <path
          d="M454 114 L457 126 L469 129 L457 132 L454 144 L451 132 L439 129 L451 126 Z"
          fill="#111318"
        />
      </svg>

      <div className={`container ${styles.content}`}>
        <span className={styles.plate}>OUTSIDE THE KNOWN COORDINATES // 404</span>
        <span className={styles.code}>404</span>
        <h1>这条轨迹，暂时没有终点。</h1>
        <p>
          页面可能已移动，或还没有被创造。
          <br />
          回到熟悉的地方，开始新的探索。
        </p>
        <Link className="button" href="/">
          <span>回到首页</span>
          <ArrowUpRight size={15} />
        </Link>
      </div>
    </main>
  );
}
