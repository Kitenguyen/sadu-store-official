import { MOBILE_HERO_CONTENT } from "../lib/mobile-hero-content";

export function EggDesktopHero() {
  const hero = MOBILE_HERO_CONTENT["trung-ga-thao-duoc"];

  return (
    <section className="relative isolate overflow-hidden bg-[#102719] pb-16 pt-32 lg:pb-24 lg:pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(222,184,102,0.22),transparent_29%),linear-gradient(112deg,#102719_0%,#173a24_52%,#102719_100%)]" />
      <div className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-10 lg:grid-cols-[0.88fr_1.12fr] lg:gap-16">
        <div className="max-w-xl">
          <p className="inline-flex rounded-full border border-[#e4c27c]/30 bg-[#e4c27c]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#f5db9b]">
            {hero.badge}
          </p>
          <h1 className="mt-6 text-5xl font-bold leading-[1.05] tracking-tight text-[#fff8ef] lg:text-6xl">
            {hero.title}
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#f6e8d4]/80">{hero.body}</p>
          <div className="mt-7 flex flex-wrap gap-2.5">
            {hero.chips.map((chip) => (
              <span key={chip} className="rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm text-[#f6e8d4]/90">
                {chip}
              </span>
            ))}
          </div>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href={hero.primaryHref} className="inline-flex min-h-13 items-center justify-center rounded-full bg-[#e4c27c] px-7 py-3.5 text-base font-semibold text-[#162516] transition hover:brightness-105">
              {hero.primaryLabel}
            </a>
            <a href={hero.secondaryHref} className="inline-flex min-h-13 items-center justify-center rounded-full border border-white/16 bg-white/6 px-7 py-3.5 text-base font-semibold text-[#fff8ef] transition hover:bg-white/10">
              {hero.secondaryLabel}
            </a>
          </div>
        </div>

        <div className="relative justify-self-end overflow-hidden rounded-[34px] border border-white/14 bg-[#173a24] shadow-[0_42px_100px_-42px_rgba(0,0,0,0.9)]">
          <img
            src={hero.image}
            alt={hero.imageAlt}
            fetchPriority="high"
            decoding="async"
            className="aspect-[4/3] w-full max-w-[720px] object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),transparent_38%,rgba(8,31,18,0.18))]" />
        </div>
      </div>
    </section>
  );
}
