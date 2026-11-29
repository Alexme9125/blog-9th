import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { PublicPost } from "@/lib/content/types";
import { RichText, headingId, nodeText } from "@/components/site/RichText";
import { dateLabel } from "@/components/site/PostCard";
import { GeometricPostCard } from "./GeometricPostCard";
import styles from "./GeometricArticle.module.css";

export function GeometricArticle({
  post,
  related = [],
  preview = false,
}: {
  post: PublicPost;
  related?: PublicPost[];
  preview?: boolean;
}) {
  const headings =
    post.body.content
      ?.filter((n) => n.type === "heading")
      .map((n, i) => ({ text: nodeText(n), id: headingId(nodeText(n), i) })) ||
    [];

  const toc = (
    <nav aria-label="文章目录">
      {headings.map((h, i) => (
        <a key={h.id} href={`#${h.id}`}>
          <span className={styles.tocIndex}>{String(i + 1).padStart(2, "0")}</span>
          <span>{h.text}</span>
        </a>
      ))}
    </nav>
  );

  return (
    <>
      {preview && (
        <div className={styles.previewBanner}>
          草稿预览（尚未公开发布）
        </div>
      )}

      <main id="main" className={styles.page}>
        {/* Full-bleed Obsidian Architectural Masthead */}
        <header className={styles.masthead}>
          <div className={styles.mastheadShafts} aria-hidden="true" />
          <svg
            className={styles.mastheadGeometry}
            viewBox="0 0 420 340"
            fill="none"
            aria-hidden="true"
            focusable="false"
          >
            <circle cx="290" cy="176" r="146" stroke="#F2F4F7" strokeWidth="0.85" opacity="0.24" />
            <circle
              className={styles.ochreRing}
              cx="290"
              cy="176"
              r="108"
              stroke="#BA8C4F"
              strokeWidth="0.95"
              strokeDasharray="5 6"
              opacity="0.62"
            />
            <path
              className={styles.cobaltArc}
              d="M179.1 112 A 128 128 0 0 0 179.1 240"
              stroke="#1644B8"
              strokeWidth="4.5"
              opacity="0.6"
            />
            <path
              className={styles.vermilionArc}
              d="M379.9 61 A 146 146 0 0 1 379.9 291"
              stroke="#D62B22"
              strokeWidth="16"
              opacity="0.76"
            />
            <line x1="60" y1="308" x2="410" y2="54" stroke="#FFFFFF" strokeWidth="0.9" opacity="0.45" />
            <path
              d="M254 156 L257.5 170 L271.5 173.5 L257.5 177 L254 191 L250.5 177 L236.5 173.5 L250.5 170 Z"
              fill="#FFFFFF"
              opacity="0.82"
            />
            <g
              className={styles.mastheadTicks}
              fontFamily="IBM Plex Mono, monospace"
              fontSize="10"
              fill="#F2F4F7"
            >
              <text x="150" y="54" className={styles.tickA}>0</text>
              <text x="160" y="54" className={styles.tickB}>-</text>
              <text x="170" y="54" className={styles.tickC}>0</text>
              <text x="180" y="54" className={styles.tickA}>0</text>
              <text x="190" y="54" className={styles.tickD}>-</text>
              <text x="200" y="54" className={styles.tickB}>0</text>
            </g>
          </svg>

          <div className={`container ${styles.mastheadInner}`}>
            <div className={styles.breadcrumb}>
              <Link href="/">首页</Link>
              <span>/</span>
              <Link href="/search">社团刊物</Link>
              <span>/</span>
              <span>{post.category?.name || "文章"}</span>
            </div>

            {post.category && (
              <Link
                href={`/category/${post.category.slug}`}
                className={styles.categoryPlate}
              >
                <span className={styles.catAccent} aria-hidden="true" />
                <span>{post.category.name}</span>
                <ArrowUpRight size={13} />
              </Link>
            )}

            <h1>{post.title}</h1>
            <p className={styles.excerpt}>{post.excerpt}</p>

            <div className={styles.metaLedger}>
              <div>
                <span className={styles.metaKey}>作者</span>
                <strong>{post.author.name}</strong>
              </div>
              <div>
                <span className={styles.metaKey}>发布日期</span>
                <time dateTime={post.publishedAt}>
                  {dateLabel(post.publishedAt)}
                </time>
              </div>
              <div>
                <span className={styles.metaKey}>阅读时长</span>
                <span>约 {post.readingMinutes} 分钟</span>
              </div>
            </div>
          </div>
        </header>

        {/* Glacial Alabaster Reading Sheet */}
        <div className={`container ${styles.readingWrap}`}>
          <div className={styles.articleLayout}>
            <article className={styles.sheet}>
              <span className={styles.sheetCorner} aria-hidden="true">
                +
              </span>

              {post.coverUrl && (
                <div className={styles.cover}>
                  <Image
                    unoptimized
                    src={post.coverUrl}
                    alt={post.coverAlt}
                    fill
                    sizes="(max-width: 700px) 100vw, 800px"
                    priority
                  />
                </div>
              )}

              {headings.length > 0 && (
                <details className={styles.mobileToc}>
                  <summary>本文目录</summary>
                  {toc}
                </details>
              )}

              {post.demo && (
                <div className={styles.demo}>
                  示例文章 · 用于展示网站排版与阅读体验，不代表社团真实活动记录。
                </div>
              )}

              <RichText doc={post.body} />

              {post.tags.length > 0 && (
                <div className={styles.tags}>
                  <span className={styles.tagsLabel}>标签</span>
                  {post.tags.map((t) => (
                    <Link key={t.id} href={`/tag/${t.slug}`}>
                      # {t.name}
                    </Link>
                  ))}
                </div>
              )}
            </article>

            {headings.length > 0 && (
              <aside className={styles.toc}>
                <div className={styles.tocHead}>
                  <span>目录</span>
                  <i aria-hidden="true" />
                </div>
                {toc}
              </aside>
            )}
          </div>

          {related.length > 0 && (
            <section className={styles.related}>
              <div className={styles.relatedHeader}>
                <h2>相关文章</h2>
                <Link href="/search" className="text-link">
                  全部文章
                  <ArrowUpRight size={15} />
                </Link>
              </div>
              <div className={styles.relatedGrid}>
                {related.map((p, i) => (
                  <GeometricPostCard key={p.id} post={p} index={i} />
                ))}
              </div>
            </section>
          )}
        </div>
      </main>
    </>
  );
}
