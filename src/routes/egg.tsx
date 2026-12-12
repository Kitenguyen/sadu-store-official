import { createFileRoute } from "@tanstack/react-router";

import { EggTet2027Page } from "../components/egg-tet-2027-page";
import { CartDrawer, CouponWidget, MobilePurchaseBar, SupportBubble } from "../components/floating-widgets";
import { SiteNav } from "../components/site-nav";
import { SocialProofToast } from "../components/social-proof-toast";
import { CartProvider } from "../lib/cart-context";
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
      ],
      links: [
        { rel: "canonical", href: canonical },
        {
          rel: "preload",
          as: "image",
          href: assetUrl("/assets/tet-egg/tui-qua-tet-sadu-1200.webp"),
          type: "image/webp",
        },
      ],
    };
  },
  component: EggLandingPage,
});

function EggLandingPage() {
  return (
    <CartProvider>
      <div id="top" className="min-h-dvh bg-[#0b2518] text-[#FFF8EF]">
        <SiteNav />
        <main id="main-content"><EggTet2027Page /></main>
        <SocialProofToast variant="trung-ga-thao-duoc" />
        <CartDrawer />
        <CouponWidget />
        <SupportBubble />
        <MobilePurchaseBar />
      </div>
    </CartProvider>
  );
}
