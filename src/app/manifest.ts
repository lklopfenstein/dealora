import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
  return {
    name: "Dealora",
    short_name: "Dealora",
    description: "Great prices, minus the scavenger hunt.",
    start_url: `${basePath}/`,
    display: "standalone",
    background_color: "#f7f5ed",
    theme_color: "#f7f5ed",
    icons: [{ src: `${basePath}/icon.svg`, sizes: "any", type: "image/svg+xml" }],
  };
}
