import { assetUrl } from "../lib/site";

export function TeaGiftDesktopHero() {
  return (
    <section className="relative isolate overflow-hidden bg-[#17110b] pb-16 pt-32 lg:pb-24 lg:pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,rgba(218,161,58,0.34),transparent_25%),radial-gradient(circle_at_18%_16%,rgba(112,72,27,0.42),transparent_34%),linear-gradient(118deg,#15100c,#2b1b10_53%,#102618)]" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-10 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="inline-flex rounded-full border border-[#f4d174]/35 bg-[#d6a23d]/14 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ffe5a6]">
            Ưu đãi quà sức khỏe cuối năm
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.04] tracking-tight text-[#fff9ed] lg:text-6xl">
            Mua 1kg trà SADU, tặng mật ong hoa bưởi 200g
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#f5e6ce]/82">
            Chọn trà cà gai leo yêu thích, nhận ngay quà tặng mật ong hoa bưởi thơm dịu — gửi trọn món quà sức khỏe đến người thân.
          </p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {['Áp dụng cho sản phẩm 1kg', 'Quà tặng 200g', 'Số lượng có hạn'].map((item) => (
              <span key={item} className="rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm text-[#f8e8cd]">
                {item}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#promo-products" className="inline-flex min-h-13 items-center justify-center rounded-full bg-[#e7bd57] px-7 py-3.5 text-base font-semibold text-[#1c160e] transition hover:brightness-105">
              Chọn trà nhận quà
            </a>
            <a href="#gift-program" className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/16 bg-white/6 px-7 py-3.5 text-base font-semibold text-[#fff9ed] transition hover:bg-white/10">
              Xem thể lệ ưu đãi
            </a>
          </div>
        </div>

        <div className="relative justify-self-end overflow-hidden rounded-[34px] border border-[#f2d180]/28 bg-[#272015] shadow-[0_42px_100px_-42px_rgba(0,0,0,0.95)]">
          <img
            src={assetUrl('/assets/optimized/year-end-tea-gift.webp')}
            alt="Mua 1kg trà cà gai leo SADU tặng mật ong hoa bưởi 200g"
            fetchPriority="high"
            decoding="async"
            className="aspect-square w-full max-w-[680px] object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,232,165,0.12),transparent_38%,rgba(24,17,8,0.28))]" />
        </div>
      </div>
    </section>
  );
}
