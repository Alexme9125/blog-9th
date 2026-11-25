import { getSiteEdition } from "@/lib/site-edition";
import { GeometricMarginArt } from "@/components/geometric/GeometricMarginArt";
import { GeometricPageHeader } from "@/components/geometric/GeometricPageHeader";
import geoCommunity from "@/components/geometric/GeometricCommunity.module.css";
import { MarginGeometry } from "./MarginGeometry";
import styles from "./Community.module.css";
export function CommunityLayout({
  title,
  intro,
  eyebrow,
  children,
}: {
  title: string;
  intro: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  if (getSiteEdition() === "geometric") {
    return (
      <main id="main" className={geoCommunity.page}>
        <GeometricMarginArt />
        <div className={`container ${geoCommunity.inner}`}>
          <GeometricPageHeader
            eyebrow={eyebrow}
            title={title}
            description={intro}
          />
          {children}
        </div>
      </main>
    );
  }
  return (
    <main id="main" className={styles.page}>
      <MarginGeometry variant="journal" />
      <div className="container">
        <header className={styles.header}>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>
        {children}
      </div>
    </main>
  );
}
