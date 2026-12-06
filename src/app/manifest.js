import { site } from "@/content/site";

/** /manifest.webmanifest — name, colours and icons for "Add to home screen". */
export default function manifest() {
  return {
    name: `${site.name} — ${site.descriptor}`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#f5ebdc",
    theme_color: "#f5ebdc",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
