import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.shortName,
    description: site.fullName,
    start_url: "/",
    display: "standalone",
    background_color: "#fbfaf7",
    theme_color: "#03214a",
    icons: [{ src: "/icon", sizes: "96x96", type: "image/png" }],
  };
}
