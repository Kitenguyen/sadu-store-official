import { createFileRoute } from "@tanstack/react-router";

import { LandingPage } from "./index";
import { SITE_ORIGIN, assetUrl, withBasePath } from "../lib/site";

export const Route = createFileRoute("/egg")({
  head: () => {
    const canonical = new URL(withBasePath("/egg"), SITE_ORIGIN).toString();
    const ogImage = new URL(assetUrl("/assets/tet-egg/og_tet_egg_1200x630.jpg"), SITE_ORIGIN).toString();

    return {
      meta: [
        { title: "Quà Tết Trứng Gà SADU 2027 | Tết này, nói thương thành lời" },
        {
          name: "description",
          content:
            "Túi quà trứng gà SADU dành cho bố mẹ dịp Tết. Giao tận nhà trước Tết, số lượng giới hạn.",
        },
        { property: "og:title", content: "Quà Tết Trứng Gà SADU 2027 | Tết này, nói thương thành lời" },
        { property: "og:description", content: "Túi quà trứng gà SADU dành cho bố mẹ dịp Tết. Giao tận nhà trước Tết, số lượng giới hạn." },
        { property: "og:image", content: ogImage },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:url", content: canonical },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: "Quà Tết Trứng Gà SADU 2027 | Tết này, nói thương thành lời" },
        { name: "twitter:description", content: "Túi quà trứng gà SADU dành cho bố mẹ dịp Tết. Giao tận nhà trước Tết, số lượng giới hạn." },
        { name: "twitter:image", content: ogImage },
        { property: "og:image:alt", content: "Quà Tết trứng gà SADU 2027" },
      ],
      links: [
        { rel: "canonical", href: canonical },
        {
          rel: "preload",
          as: "image",
          href: assetUrl("/assets/tet-egg/tet-hero-v2-640.webp"),
          type: "image/webp",
          media: "(max-width: 767px)",
        },
        {
          rel: "preload",
          as: "image",
          href: assetUrl("/assets/tet-egg/tet-hero-v2.webp"),
          type: "image/webp",
          media: "(min-width: 768px)",
        },
      ],
    };
  },
  component: EggLandingPage,
});

function EggLandingPage() {
  return <LandingPage hero="trung-ga-thao-duoc" eggMode />;
}
