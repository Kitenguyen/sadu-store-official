import { MOBILE_HERO_CONTENT, type MobileHeroVariant } from "../lib/mobile-hero-content";
import { comboProducts, products, promotionProducts } from "../lib/products";
import { assetUrl } from "../lib/site";
import { ProductCard } from "./product-card";

const productLookup = new Map(products.map((product) => [product.id, product]));

function SectionHeader({ kicker, title, body }: { kicker: string; title: string; body?: string }) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#D6B36A]">
          {kicker}
        </p>
        <h2 className="text-[1.9rem] font-bold tracking-tight text-[#fff8ef] md:text-4xl">
          {title}
        </h2>
      </div>
      {body ? <p className="max-w-sm text-sm leading-relaxed text-[#f3e1ca]/64">{body}</p> : null}
    </div>
  );
}

function VolumeEggOffer() {
  return (
    <article className="mt-6 overflow-hidden rounded-[24px] border border-[#d6b36a]/30 bg-[linear-gradient(135deg,#1e5b38,#123020)] text-white shadow-[0_24px_60px_-35px_rgba(0,0,0,0.82)] md:grid md:grid-cols-[minmax(0,1fr)_260px] md:items-center">
      <div className="p-5 md:p-7">
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#f6d48d]">Ưu đãi số lượng lớn</p>
        <h3 className="mt-2 text-2xl font-bold">Combo cho doanh nghiệp</h3>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/78">Từ 10 hộp trứng gà SADU, liên hệ trực tiếp để được tư vấn lịch giao và thỏa thuận giá theo số lượng đặt.</p>
        <a href="tel:+84355532863" className="mt-5 inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#f6d48d] px-6 text-sm font-bold text-[#173426] transition hover:bg-[#ffe7b7]">
          Gọi 0355 532 863
        </a>
      </div>
      <img
        src={assetUrl("/assets/tet-egg/combo-doanh-nghiep-tet.webp")}
        alt="Combo quà Tết trứng gà SADU dành cho doanh nghiệp"
        width={900}
        height={900}
        loading="lazy"
        decoding="async"
        className="aspect-[4/3] h-full w-full object-cover object-center md:aspect-square"
      />
    </article>
  );
}

export function FeaturedProducts({
  variant = "default",
  eggMode = false,
}: {
  variant?: MobileHeroVariant;
  eggMode?: boolean;
}) {
  const collectionHero = MOBILE_HERO_CONTENT[variant];
  const collectionProducts = collectionHero.collectionProductIds
    .map((productId) => productLookup.get(productId))
    .filter((product): product is NonNullable<typeof product> => Boolean(product));
  const collectionGridClass = collectionProducts.length <= 2 ? "lg:grid-cols-2" : "lg:grid-cols-3";

  return (
    <section
      id="products"
      className={`relative scroll-mt-24 overflow-hidden bg-[linear-gradient(180deg,#120d09,#18110d)] py-14 md:py-28 ${
        eggMode ? "pb-28 md:pb-28" : ""
      }`}
    >
      <img
        src={assetUrl("/assets/plates/paper-grain.jpg")}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-18 mix-blend-soft-light"
      />

      <div className="relative mx-auto max-w-[1440px] space-y-11 px-5 md:space-y-16 md:px-10">
        <div id="featured-collection" className="scroll-mt-28">
          <div id="mate-collection" className="relative top-[-7rem] h-0" aria-hidden="true" />
          <SectionHeader
            kicker={collectionHero.collectionKicker}
            title={collectionHero.collectionTitle}
            body={collectionHero.collectionBody}
          />
          <div className={`grid grid-cols-2 gap-3 md:grid-cols-2 md:gap-5 ${collectionGridClass}`}>
            {collectionProducts.map((product) => (
              <ProductCard key={product.id} product={product} compactMobile />
            ))}
          </div>
          {eggMode ? <VolumeEggOffer /> : null}
        </div>

        <div id="promo-products" className="scroll-mt-28">
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-[#d6b36a]/20 bg-[#d6b36a]/10 px-4 py-2 text-sm font-semibold text-[#f0d5ae]">
            <span className="rounded-full bg-[#b5502f] px-2.5 py-1 text-[11px] uppercase tracking-[0.16em] text-white">
              Today Only
            </span>
            <span>Flash Sale · Save up to 30%</span>
          </div>

          <SectionHeader
            kicker="Trà túi lọc khuyến mại"
            title="Trà túi lọc khuyến mại"
            body="Mỗi sản phẩm khuyến mại đều hiển thị rõ giá gốc, giá giảm và thông tin ưu đãi để khách dễ chốt đơn."
          />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {promotionProducts.map((product) => (
              <ProductCard key={product.id} product={product} compactMobile />
            ))}
          </div>
        </div>

        <div id="bundle" className="scroll-mt-28">
          <SectionHeader kicker="Combo khuyến mại" title="Combo khuyến mại" />
          <div className="grid grid-cols-2 gap-3 md:grid-cols-2 md:gap-5 lg:grid-cols-4">
            {comboProducts.map((product) => (
              <ProductCard key={product.id} product={product} compactMobile />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
