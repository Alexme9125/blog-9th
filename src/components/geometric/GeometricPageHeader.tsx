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
          <path d="M148 34 A 62 62 0 0 1 144 122" stroke="#1644B8" strokeWidth="10" opacity="0.72" />
          <line x1="20" y1="132" x2="174" y2="20" stroke="#D62B22" strokeWidth="0.9" opacity="0.65" />
          <rect x="44" y="42" width="44" height="58" stroke="#111318" strokeWidth="0.8" opacity="0.26" />
          <path d="M116 68v16M108 76h16" stroke="#111318" strokeWidth="1" opacity="0.58" />
        </svg>
      )}
    </header>
  );
}
