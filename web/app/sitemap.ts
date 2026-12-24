import type { MetadataRoute } from "next";
import { getSurahMeta } from "@/lib/quran";
import { siteUrl } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
    ...getSurahMeta().map((surah) => ({
      url: `${siteUrl}/surah/${surah.number_of_surah}/`,
      lastModified: new Date(),
      changeFrequency: "yearly" as const,
      priority: 0.7,
    })),
  ];
}
