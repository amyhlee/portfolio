import { ogSize, renderOgImage } from "@/lib/og-image";
import { contactData, heroData, siteData } from "@/lib/portfolio-data";

export const alt = siteData.title;
export const size = ogSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    label: `${siteData.name} · ${contactData.location}`,
    title: heroData.headline,
    footer: new URL(siteData.url).host,
  });
}
