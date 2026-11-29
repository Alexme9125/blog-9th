import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { GeometricHeader } from "@/components/geometric/GeometricHeader";
import { GeometricFooter } from "@/components/geometric/GeometricFooter";
import { GeometricTransitionProvider } from "@/components/geometric/GeometricTransition";
import "@/components/geometric/geometric-scope.css";
import { getSiteSettings } from "@/lib/content/public";
import { getEffectivePublicUrl } from "@/lib/site-access/store";
import { getSiteEdition } from "@/lib/site-edition";
import type { Metadata } from "next";
export const dynamic = "force-dynamic";
export async function generateMetadata(): Promise<Metadata> {
  return { metadataBase: new URL(await getEffectivePublicUrl()) };
}
export default async function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const settings = await getSiteSettings();
  const edition = getSiteEdition();
  const isGeometric = edition === "geometric";
  if (isGeometric) {
    return (
      <div id="top" data-site-edition={edition}>
        <GeometricTransitionProvider>
          <GeometricHeader settings={settings} />
          {children}
          <GeometricFooter settings={settings} />
        </GeometricTransitionProvider>
      </div>
    );
  }
  return (
    <div id="top" data-site-edition={edition}>
      <Header settings={settings} />
      {children}
      <Footer settings={settings} />
    </div>
  );
}
