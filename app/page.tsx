import MatchaHero from "@/components/hero/MatchaHero";
import WatercolorGallery from "@/components/WatercolorGallery";
import { SiteFooter, SiteNav } from "@/components/SiteChrome";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <MatchaHero />
        <WatercolorGallery />
      </main>
      <SiteFooter />
    </>
  );
}
