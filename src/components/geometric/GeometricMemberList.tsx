/* eslint-disable @next/next/no-img-element -- Controlled media must bypass the public image optimizer cache. */
import { ArrowUpRight } from "lucide-react";
import type { Member } from "@/lib/content/types";
import { safeUrl } from "@/components/site/RichText";
import styles from "./GeometricMemberList.module.css";

const accents = ["cobalt", "vermilion", "ochre"] as const;

export function GeometricMemberList({ members }: { members: Member[] }) {
  return (
    <div className={styles.grid}>
      {members.map((m, idx) => {
        const accent = accents[idx % accents.length];
        const dossierNo = String(idx + 1).padStart(2, "0");
        const validLinks = m.links.filter((l) => safeUrl(l.url));
        return (
          <article key={m.id} className={`${styles.card} ${styles[accent]}`}>
            {/* Subtle corner quarter-arc geometry echoing PV operator dossiers */}
            <svg
              className={styles.cornerArc}
              viewBox="0 0 96 96"
              fill="none"
              aria-hidden="true"
              focusable="false"
            >
              <path
                className={styles.cornerRim}
                d="M96 10 A 86 86 0 0 0 10 96"
                stroke="currentColor"
                strokeWidth="1"
                opacity="0.28"
              />
              <path
                className={styles.cornerSector}
                d="M96 34 A 62 62 0 0 0 34 96"
                stroke="currentColor"
                strokeWidth="8"
                opacity="0.16"
              />
            </svg>

            <div className={styles.topMeta}>
              <span className={styles.dossierId}>{dossierNo}</span>
              <span className={styles.cross} aria-hidden="true">
                +
              </span>
            </div>

            <div className={styles.identity}>
              <div className={styles.portraitWrap}>
                <div className={styles.portrait}>
                  {m.avatarUrl ? (
                    <img src={m.avatarUrl} alt={m.name} />
                  ) : (
                    <span>{m.name.slice(0, 1)}</span>
                  )}
                </div>
              </div>

              <div className={styles.nameBlock}>
                <h2>{m.name}</h2>
                <span className={styles.role}>{m.role}</span>
              </div>
            </div>

            <p className={styles.bio}>{m.bio}</p>

            {m.interests.length > 0 && (
              <div className={styles.tags}>
                {m.interests.map((interest) => (
                  <span key={interest}># {interest}</span>
                ))}
              </div>
            )}

            {validLinks.length > 0 && (
              <div className={styles.links}>
                {validLinks.map((l) => (
                  <a key={l.url} href={l.url} rel="noopener noreferrer">
                    <span>{l.label}</span>
                    <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}
