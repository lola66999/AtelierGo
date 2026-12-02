import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "AtelierGo — yaqin atelye va tikuvchilar",
    short_name: "AtelierGo",
    description: "O'zingizga yaqin tikuvchi va atelyelarni toping",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#f8efe9",
    theme_color: "#7a1c37",
    lang: "uz",
    icons: [
      {
        src: "/pwa-icon?size=192",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-icon?size=512",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/pwa-icon?size=512&maskable=1",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    shortcuts: [
      { name: "Atelyelar", url: "/tailors" },
      { name: "Sevimlilar", url: "/favorites" },
    ],
  };
}