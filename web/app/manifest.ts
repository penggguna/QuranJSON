import type { MetadataRoute } from "next";
import { siteDescription, siteName } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteName} - Read the Quran`,
    short_name: siteName,
    description: siteDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#0b1210",
    theme_color: "#0b1210",
    icons: [{ src: "/icon-512.png", sizes: "512x512", type: "image/png" }],
  };
}
