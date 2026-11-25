import { getSiteEdition } from "@/lib/site-edition";
import { AnniversaryHero } from "@/components/anniversary/AnniversaryHero";
import { GeometricHero } from "@/components/geometric/GeometricHero";
import { ClassicHero } from "./ClassicHero";
export function Hero(props: {
  slogan: string;
  name?: string;
  description?: string;
}) {
  const edition = getSiteEdition();
  if (edition === "geometric") return <GeometricHero {...props} />;
  return edition === "classic" ? (
    <ClassicHero {...props} />
  ) : (
    <AnniversaryHero {...props} />
  );
}
