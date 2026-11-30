import { useEffect, useState } from "react";
import { assetUrl } from "../lib/site";

function getRemaining(target: number) {
  const diff = Math.max(0, target - Date.now());
  const hours = Math.floor(diff / 3_600_000);
  const minutes = Math.floor((diff % 3_600_000) / 60_000);
  const seconds = Math.floor((diff % 60_000) / 1000);
  return { hours, minutes, seconds };
}

function two(n: number) {
  return String(n).padStart(2, "0");
}

function TimerBox({ label, value }: { label: string; value: number }) {
  return (
    <div className="min-w-[58px] rounded-2xl border border-white/8 bg-black/16 px-3 py-2 text-center">
      <div className="text-base font-bold tracking-[0.16em] text-white">{two(value)}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/55">{label}</div>
    </div>
  );
}

export function PromoBanner({ teaGiftCampaign = true }: { teaGiftCampaign?: boolean }) {
  const [target] = useState(() => Date.now() + 1000 * 60 * 60 * 8);
  const [remaining, setRemaining] = useState(() => getRemaining(target));

  useEffect(() => {
    const id = window.setInterval(() => setRemaining(getRemaining(target)), 1000);
    return () => window.clearInterval(id);
  }, [target]);

  if (teaGiftCampaign) {
    return (
      <section id="gift-program" className="relative overflow-hidden bg-[linear-gradient(130deg,#17110b,#302012_54%,#123221)] py-5 text-[#fff9ed]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#f2ce72]/70 to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <span className="gift-sparkle gift-sparkle--one">✦</span>
          <span className="gift-sparkle gift-sparkle--two">✧</span>
          <span className="gift-sparkle gift-sparkle--three">✦</span>
          <span className="gift-sparkle gift-sparkle--four">✧</span>
          <span className="gift-sheen" />
        </div>
        <div className="relative mx-auto grid max-w-[1440px] items-center gap-5 px-5 md:grid-cols-[1fr_auto] md:px-10">
          <div className="flex items-center gap-4 md:gap-6">
            <img
              src={assetUrl('/assets/optimized/year-end-rau-ma-gift.webp')}
              alt="Ưu đãi tặng mật ong hoa bưởi 200g khi mua trà SADU 1kg"
              loading="lazy"
              decoding="async"
              className="h-24 w-24 shrink-0 rounded-2xl border border-[#f2ce72]/30 object-cover shadow-[0_16px_36px_-20px_rgba(0,0,0,0.9)] md:h-28 md:w-28"
            />
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#ffe4a1]">Quà tặng kèm đơn</p>
              <h2 className="mt-1 text-xl font-bold tracking-tight md:text-2xl">Mua 1kg trà SADU tặng mật ong hoa bưởi 200g</h2>
              <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[#f6e5c7]/76">Áp dụng cho các sản phẩm trà 1kg gắn nhãn SALE. Quà được thêm tự động theo điều kiện chương trình.</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => document.getElementById("promo-products")?.scrollIntoView({ behavior: "smooth" })}
            className="whitespace-nowrap rounded-full bg-[#e7bd57] px-5 py-3 text-sm font-semibold text-[#1c160e] transition hover:brightness-105 active:scale-[0.97]"
          >
            Chọn trà nhận quà
          </button>
        </div>
        <style>{`
          .gift-sparkle { position: absolute; color: #ffe6a0; font-size: clamp(1rem, 2vw, 1.9rem); opacity: 0.34; animation: gift-sparkle 2.8s ease-in-out infinite; text-shadow: 0 0 18px rgba(250, 204, 97, 0.95); }
          .gift-sparkle--one { top: 18%; left: 6%; }
          .gift-sparkle--two { top: 68%; left: 38%; animation-delay: 0.7s; }
          .gift-sparkle--three { top: 21%; right: 18%; animation-delay: 1.25s; }
          .gift-sparkle--four { bottom: 12%; right: 5%; animation-delay: 1.9s; }
          .gift-sheen { position: absolute; inset: -40% auto -40% -20%; width: 18%; transform: rotate(18deg); background: linear-gradient(90deg, transparent, rgba(255,232,166,0.18), transparent); animation: gift-sheen 5.5s ease-in-out infinite; }
          @keyframes gift-sparkle { 0%, 100% { opacity: 0.18; transform: scale(0.65) rotate(0deg); } 50% { opacity: 0.92; transform: scale(1.2) rotate(18deg); } }
          @keyframes gift-sheen { 0%, 20% { translate: 0 0; opacity: 0; } 45% { opacity: 1; } 70%, 100% { translate: 660% 0; opacity: 0; } }
          @media (prefers-reduced-motion: reduce) { .gift-sparkle, .gift-sheen { animation: none; } }
        `}</style>
      </section>
    );
  }

  return (
    <div className="relative overflow-hidden bg-[linear-gradient(135deg,#1b130f,#251912_55%,#342319)] py-4 text-[#FAF9F5]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#d6b36a]/50 to-transparent" />
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-5 md:px-10">
        <div className="flex flex-col items-center justify-center gap-2 text-center text-sm font-medium sm:flex-row sm:flex-wrap sm:gap-5">
          <span>Miễn phí vận chuyển cho đơn hàng từ 250.000đ</span>
          <span>Đơn đầu tiên nhận voucher 5.000đ</span>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 rounded-[28px] border border-[#d6b36a]/14 bg-[linear-gradient(135deg,rgba(255,255,255,0.07),rgba(255,255,255,0.02))] px-5 py-5 text-center shadow-[0_35px_65px_-40px_rgba(0,0,0,0.8)] md:flex-row md:text-left">
          <div>
            <div className="mb-3 inline-flex items-center rounded-full bg-[#D6B36A] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#1E1A14]">
              Flash Sale
            </div>
            <h2 className="text-2xl font-bold tracking-tight md:text-3xl">Today Only</h2>
            <p className="mt-2 text-sm text-white/70">
              Save up to 30% cho các dòng trà túi lọc và combo khuyến mại.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <TimerBox label="HH" value={remaining.hours} />
            <TimerBox label="MM" value={remaining.minutes} />
            <TimerBox label="SS" value={remaining.seconds} />
          </div>

          <button
            type="button"
            onClick={() => {
              const el = document.getElementById("promo-products");
              el?.scrollIntoView({ behavior: "smooth" });
            }}
            className="whitespace-nowrap rounded-full bg-[#D6B36A] px-5 py-3 text-sm font-semibold text-[#1E1A14] transition hover:brightness-105 active:scale-[0.97]"
          >
            Xem ưu đãi ngay
          </button>
        </div>
      </div>
    </div>
  );
}
