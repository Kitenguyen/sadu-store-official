import { createFileRoute } from "@tanstack/react-router";
import { NhaLongDaoFilmPage } from "../components/nha-long-dao-film";
import { SITE_ORIGIN, assetUrl, withBasePath } from "../lib/site";

export const Route = createFileRoute("/nha-long-dao")({
  head: () => {
    const canonical = new URL(withBasePath("/nha-long-dao"), SITE_ORIGIN).toString();
    return {
      meta: [
        { title: "Nhà Lòng Đào | Phim Tết SADU" },
        { name: "description", content: "Xem trọn bộ 10 tập phim Nhà Lòng Đào do SADU giới thiệu." },
        { property: "og:url", content: canonical },
        { property: "og:image", content: new URL(assetUrl("/assets/nha-long-dao/posters/tap-01.webp"), SITE_ORIGIN).toString() },
      ],
      links: [
        { rel: "canonical", href: canonical },
        { rel: "preload", as: "image", href: assetUrl("/assets/nha-long-dao/posters/tap-01.webp") },
      ],
    };
  },
  component: NhaLongDaoFilmPage,
});
