import { SITE_URL } from "@/lib/site";
import { packages } from "@/data/packages";
import { stays } from "@/data/stays";

export default function sitemap() {
  const now = new Date();
  const homeImages = [
    "/images/hero-kashmir-dal-lake-shikara-winter.jpg",
    ...packages.map((p) => p.image),
    ...stays.map((s) => s.image),
  ].map((src) => `${SITE_URL}${src}`);

  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: "weekly", priority: 1, images: homeImages },
    { url: `${SITE_URL}/privacy-policy`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms-and-conditions`, lastModified: now, changeFrequency: "yearly", priority: 0.2 },
  ];
}
