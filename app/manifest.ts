import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Inglês com João",
    short_name: "Inglês com João",
    description: "Curso de conversação e inglês do dia a dia.",
    start_url: "./",
    display: "standalone",
    background_color: "#fcfbf8",
    theme_color: "#d03b30",
    icons: [
      {
        src: "icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
