import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { PublicPost } from "@/lib/content/types";
import { dateLabel } from "@/components/site/PostCard";
import { AsciiFlicker } from "./AsciiFlicker";
import styles from "./GeometricPostCard.module.css";

const accents = ["cobalt", "vermilion", "ochre"] as const;

export function GeometricPostCard({
  post,
  index = 0,
}: {
  post: PublicPost;
  index?: number;
}) {
  const accent = accents[index % accents.length];
  const plateCode = String(index + 1).padStart(2, "0");
  const isTextOnly = !post.coverUrl;

  return (
    <article
      className={`${styles.card} ${styles[accent]} ${isTextOnly ? styles.textCard : ""}`}
    >
      <Link
        className={styles.link}
        href={`/posts/${post.slug}`}
        aria-label={`阅读：${post.title}`}
      >
        <div className={styles.topRule}>
          <span className={styles.accentBar} aria-hidden="true" />
          <span className={styles.plateTag}>
            <span>{post.category?.name || "社团刊物"}</span>
          </span>
          <time className={styles.date} dateTime={post.publishedAt}>
            {dateLabel(post.publishedAt)}
          </time>
        </div>

        {post.coverUrl ? (
          <div className={styles.cover}>
            <Image
              unoptimized
              src={post.coverUrl}
              alt={post.coverAlt}
              fill
              sizes="(max-width: 700px) 100vw, 620px"
              priority={index < 2}
            />
            <span className={styles.coverStamp}>{plateCode}</span>
            <span className={styles.coverCross} aria-hidden="true">
              +
            </span>
          </div>
        ) : (
          <div className={styles.textDiagram} aria-hidden="true">
            <span className={styles.watermarkNum}>{plateCode}</span>
            <div className={styles.diagramMeta}>
              <AsciiFlicker
                rows={1}
                cols={8}
                variant="binary"
                seed={index + 1}
                className={styles.cardFlicker}
              />
              <i />
              <span>{plateCode}</span>
            </div>
          </div>
        )}

        <div className={styles.body}>
          <h3>{post.title}</h3>
          <p>{post.excerpt}</p>

          <div className={styles.footer}>
            <span className={styles.byline}>
              <strong>{post.author.name}</strong>
              <span className={styles.sep} aria-hidden="true">
                /
              </span>
              <span>约 {post.readingMinutes} 分钟</span>
            </span>
            <span className={styles.arrow} aria-hidden="true">
              <ArrowUpRight size={17} strokeWidth={1.9} />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
