import { business } from "@/lib/site";

export default function manifest() {
  return {
    name: `${business.name}, Kashmir Tour Packages`,
    short_name: business.name,
    description: "Customized Kashmir tour packages from Srinagar.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#102D4D",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
