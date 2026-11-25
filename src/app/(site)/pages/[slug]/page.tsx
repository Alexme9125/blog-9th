import { notFound } from "next/navigation";
import { getPublicPage, getMembers } from "@/lib/content/public";
import { getSiteEdition } from "@/lib/site-edition";
import { PageBlocks } from "@/components/site/PageBlocks";
import { GeometricMarginArt } from "@/components/geometric/GeometricMarginArt";
import { GeometricPageHeader } from "@/components/geometric/GeometricPageHeader";
import geoPages from "@/components/geometric/GeometricPages.module.css";
import styles from "@/components/site/Site.module.css";
export default async function StaticPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPublicPage(slug);
  if (!page) notFound();
  const members = await getMembers();
  if (getSiteEdition() === "geometric") {
    return (
      <main id="main" className={geoPages.page}>
        <GeometricMarginArt />
        <div className={`container ${geoPages.inner}`}>
          <GeometricPageHeader
            eyebrow="DARWIN // COMMUNITY"
            title={page.title}
            description={page.description || undefined}
          />
          <PageBlocks blocks={page.blocks} members={members} />
        </div>
      </main>
    );
  }
  return (
    <main id="main" className={"container " + styles.pageContent}>
      <header className={styles.pageHeader}>
        <span className="eyebrow">DARWIN / COMMUNITY</span>
        <h1>{page.title}</h1>
        {page.description && <p>{page.description}</p>}
      </header>
      <PageBlocks blocks={page.blocks} members={members} />
    </main>
  );
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = await getPublicPage(slug);
  return { title: p?.title || "页面", description: p?.description };
}
