import styles from "./GeometricPageHeader.module.css";

export function GeometricPageHeader({
  eyebrow,
  title,
  description,
  art,
  children,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  art?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <header className={`${styles.header} ${art ? styles.withArt : ""}`}>
      {/* Five-line staff hairlines echoing PV 04:29 */}
      <div className={styles.staff} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      {/* Subtle blinking 0/- terminal ticker in header corner */}
      <div className={styles.ticker} aria-hidden="true">
        <span className={styles.tickA}>0</span>
        <span className={styles.tickB}>-</span>
        <span className={styles.tickC}>0</span>
        <span className={styles.tickD}>0</span>
        <span className={styles.tickB}>-</span>
        <span className={styles.tickA}>-</span>
        <span className={styles.tickAccent}>0</span>
        <span className={styles.tickC}>-</span>
      </div>

      <div className={styles.copy}>
        <div className={styles.badge}>
          <span className={styles.badgeSquare} aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {children}
      </div>

      {art ? (
        <div className={styles.artSlot}>{art}</div>
      ) : (
        <svg
          className={styles.defaultMotif}
          viewBox="0 0 180 150"
          fill="none"
          aria-hidden="true"
          focusable="false"
        >
          <circle cx="116" cy="76" r="56" stroke="#111318" strokeWidth="0.85" opacity="0.22" />
          <circle
            className={styles.ochreRing}
            cx="116"
            cy="76"
            r="39"
            stroke="#BA8C4F"
            strokeWidth="0.85"
            strokeDasharray="3 4"
            opacity="0.65"
          />
          <path
            className={styles.cobaltArc}
            d="M154.6 30 A 60 60 0 0 1 154.6 122"
            stroke="#1644B8"
            strokeWidth="10"
            opacity="0.76"
          />
          <line x1="20" y1="132" x2="174" y2="20" stroke="#D62B22" strokeWidth="0.9" opacity="0.65" />
          <rect x="44" y="42" width="44" height="58" stroke="#111318" strokeWidth="0.8" opacity="0.26" />
          <path d="M116 68v16M108 76h16" stroke="#111318" strokeWidth="1" opacity="0.58" />
        </svg>
      )}
    </header>
  );
}
