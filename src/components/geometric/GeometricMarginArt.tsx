import { AsciiFlicker } from "./AsciiFlicker";
import styles from "./GeometricMarginArt.module.css";

export function GeometricMarginArt() {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.leftTicker}>
        <AsciiFlicker rows={2} cols={7} variant="binary" seed={31} />
      </div>

      <svg className={styles.left} viewBox="0 0 280 560" fill="none" focusable="false">
        <circle cx="-18" cy="248" r="210" stroke="#1644B8" strokeWidth="1" opacity="0.22" />
        <g className={styles.leftRingSpin}>
          <circle
            cx="-18"
            cy="248"
            r="158"
            stroke="#111318"
            strokeWidth="0.75"
            strokeDasharray="4 6"
            opacity="0.18"
          />
        </g>
        <g className={styles.leftSector}>
          <path
            d="M118 124 A 184 184 0 0 1 124 366"
            stroke="#1644B8"
            strokeWidth="10"
            strokeLinecap="butt"
            opacity="0.16"
          />
        </g>
        <path d="M18 68H186V394H18V68Z" stroke="#111318" strokeWidth="0.8" opacity="0.14" />
        <path d="M52 104h74v44h52" stroke="#D62B22" strokeWidth="1" opacity="0.34" />
        <path d="M178 140v16M170 148h16" stroke="#D62B22" strokeWidth="1" opacity="0.52" />
        <path d="M18 446h92M18 456h54" stroke="#111318" strokeWidth="0.85" opacity="0.22" />
      </svg>

      <div className={styles.rightTicker}>
        <AsciiFlicker rows={2} cols={7} variant="binary" seed={43} />
      </div>

      <svg className={styles.right} viewBox="0 0 320 520" fill="none" focusable="false">
        <g className={styles.rightSector}>
          <path
            d="M276 74 A 196 196 0 0 0 132 372"
            stroke="#D62B22"
            strokeWidth="12"
            strokeLinecap="butt"
            opacity="0.17"
          />
        </g>
        <line x1="320" y1="22" x2="26" y2="480" stroke="#111318" strokeWidth="0.85" opacity="0.16" />
        <rect x="196" y="138" width="94" height="148" stroke="#1644B8" strokeWidth="0.85" opacity="0.22" />
        <path d="M186 138h20M196 128v20M280 286h20M290 276v20" stroke="#111318" strokeWidth="0.9" opacity="0.34" />
        <path
          d="M174 226 L177 236 L187 239 L177 242 L174 252 L171 242 L161 239 L171 236 Z"
          fill="#BA8C4F"
          opacity="0.5"
        />
      </svg>
    </div>
  );
}
