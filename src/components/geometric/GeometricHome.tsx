import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { PostResult, SiteSettings, Taxonomy } from "@/lib/content/types";
import { GeometricHero } from "./GeometricHero";
import { GeometricMarginArt } from "./GeometricMarginArt";
import { GeometricPostCard } from "./GeometricPostCard";
import { GeometricSplitPoster } from "./GeometricSplitPoster";
import styles from "./GeometricHome.module.css";

export function GeometricHome({
  settings,
  categories,
  result,
  activeCategory,
}: {
  settings: SiteSettings;
  categories: Taxonomy[];
  result: PostResult;
  activeCategory?: string;
}) {
  return (
    <main id="main">
      {/* Act I — Obsidian Monolith & Geometric Abstract Stage */}
      <GeometricHero
        slogan={settings.slogan}
        name={settings.name}
        description={settings.description}
      />

      {/* Act II — Glacial Alabaster Architectural Journal */}
      <section id="journal" className={styles.journalSection}>
        <GeometricMarginArt />

        <div className={`container ${styles.journalInner}`}>
          {/* Five-line hairline section header */}
          <div className={styles.staffHeader}>
            <div className={styles.staffLines} aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>

            <div className={styles.headingLeft}>
              <div className={styles.sectionPlate}>
                <span className={styles.plateAccent}>02</span>
                <span className={styles.plateSolid}>社团刊物</span>
              </div>
              <h2>最新文章</h2>
            </div>

            <Link className={styles.allPostsLink} href="/search">
              <span>全部文章</span>
              <ArrowUpRight size={16} strokeWidth={1.9} />
            </Link>
          </div>

          <div className={styles.filterBar}>
            <nav aria-label="文章分类">
              <Link
                href="/#journal"
                className={!activeCategory ? styles.filterActive : ""}
              >
                全部
              </Link>
              {categories.map((c) => (
                <Link
                  key={c.id}
                  href={`/?category=${c.slug}#journal`}
                  className={
                    activeCategory === c.slug ? styles.filterActive : ""
                  }
                >
                  {c.name}
                </Link>
              ))}
            </nav>
            <span className={styles.count}>
              共 {String(result.total).padStart(2, "0")} 篇
            </span>
          </div>

          {result.posts.length ? (
            <div className={styles.postGrid}>
              {result.posts.map((p, i) => (
                <GeometricPostCard key={p.id} post={p} index={i} />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h3>暂无文章</h3>
              <p>当前分类下还没有已发布内容。</p>
            </div>
          )}

          {result.pages > 1 && (
            <nav className="pagination" aria-label="分页">
              {Array.from({ length: result.pages }, (_, i) => (
                <Link
                  key={i}
                  aria-current={result.page === i + 1 ? "page" : undefined}
                  href={`/?page=${i + 1}${activeCategory ? `&category=${activeCategory}` : ""}#journal`}
                >
                  {i + 1}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </section>

      {/* Act III — Asymmetric Void / Ochre Split Poster Band */}
      <GeometricSplitPoster
        siteName={settings.name}
        description={settings.description}
      />
    </main>
  );
}
