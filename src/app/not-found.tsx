import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { GeometricHeader } from "@/components/geometric/GeometricHeader";
import { GeometricFooter } from "@/components/geometric/GeometricFooter";
import "@/components/geometric/geometric-scope.css";
import { MissingPage } from "@/components/site/MissingPage";
import { defaultSiteSettings } from "@/lib/cms/defaults";
import { getSiteEdition } from "@/lib/site-edition";
export default function NotFound() {
  const edition = getSiteEdition();
  const isGeometric = edition === "geometric";
  return (
    <div id="top" data-site-edition={edition}>
      {isGeometric ? (
        <GeometricHeader settings={defaultSiteSettings} />
      ) : (
        <Header settings={defaultSiteSettings} />
      )}
      <MissingPage />
      {isGeometric ? (
        <GeometricFooter settings={defaultSiteSettings} />
      ) : (
        <Footer settings={defaultSiteSettings} />
      )}
    </div>
  );
}
