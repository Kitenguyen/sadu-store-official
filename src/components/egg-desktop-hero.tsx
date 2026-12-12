import { MOBILE_HERO_CONTENT } from "../lib/mobile-hero-content";
import { assetUrl } from "../lib/site";

export function EggDesktopHero() {
  const hero = MOBILE_HERO_CONTENT["trung-ga-thao-duoc"];

  return (
    <section className="relative isolate min-h-[660px] overflow-hidden bg-[#260508] pb-16 pt-32 lg:pb-24 lg:pt-40">
      <img
        src={assetUrl("/assets/tet-egg/tet-hero-v2.webp")}
        width="1672"
        height="941"
        alt="Không gian Tết với trứng gà thảo dược SADU"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(35,3,7,0.96)_0%,rgba(53,8,11,0.86)_39%,rgba(28,8,7,0.16)_76%,rgba(22,6,5,0.34)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_13%_16%,rgba(236,178,49,0.18),transparent_24%),linear-gradient(180deg,rgba(18,4,6,0.08),rgba(18,4,6,0.36))]" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="inline-flex rounded-full border border-[#f1cb75]/40 bg-[#d99d26]/18 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#ffe4a2]">
            {hero.badge}
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-[#fff8ef] drop-shadow-[0_3px_18px_rgba(0,0,0,0.5)] lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#fff1dc]/84">{hero.body}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {hero.chips.map((chip) => (
              <span key={chip} className="rounded-full border border-white/16 bg-[#210508]/48 px-4 py-2 text-sm text-[#fff0d4]/94 backdrop-blur-sm">
                {chip}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={hero.primaryHref} className="inline-flex min-h-13 items-center justify-center rounded-full bg-[#f0bf4d] px-7 py-3.5 text-base font-semibold text-[#2e0c08] shadow-[0_18px_38px_-18px_rgba(250,191,76,0.85)] transition hover:brightness-105">
              {hero.primaryLabel}
            </a>
            <a href={hero.secondaryHref} className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/20 bg-[#210508]/46 px-7 py-3.5 text-base font-semibold text-[#fff8ef] backdrop-blur-sm transition hover:bg-white/10">
              {hero.secondaryLabel}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
