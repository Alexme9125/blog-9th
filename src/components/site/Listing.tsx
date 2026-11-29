import Link from "next/link";
import { PostCard } from "./PostCard";
import { GeometricPostCard } from "@/components/geometric/GeometricPostCard";
import { getSiteEdition } from "@/lib/site-edition";
import type { PostResult } from "@/lib/content/types";
import styles from "./Site.module.css";
import geoPages from "@/components/geometric/GeometricPages.module.css";
export function Listing({
  result,
  baseUrl,
}: {
  result: PostResult;
  baseUrl: string;
}) {
  const isGeometric = getSiteEdition() === "geometric";
  return (
    <>
      {result.posts.length ? (
        <div className={isGeometric ? geoPages.postGrid : styles.postGrid}>
          {result.posts.map((p, i) =>
            isGeometric ? (
              <GeometricPostCard key={p.id} post={p} index={i} />
            ) : (
              <PostCard key={p.id} post={p} index={i} />
            ),
          )}
        </div>
      ) : (
        <div className="empty-state">
          <h3>{isGeometric ? "没有找到相关文章" : "还没有找到这条线索。"}</h3>
          <p>
            {isGeometric
              ? "试试更换关键词，或返回首页查看全部内容。"
              : "试试其他关键词，或回到首页继续探索。"}
          </p>
          <Link className="text-link" href="/">
            返回首页 ↗
          </Link>
        </div>
      )}
      {result.pages > 1 && (
        <nav className="pagination" aria-label="分页">
          {Array.from({ length: result.pages }, (_, i) => (
            <Link
              key={i}
              aria-current={result.page === i + 1 ? "page" : undefined}
              href={
                baseUrl +
                (baseUrl.includes("?") ? "&" : "?") +
                "page=" +
                (i + 1)
              }
            >
              {i + 1}
            </Link>
          ))}
        </nav>
      )}
    </>
  );
}
