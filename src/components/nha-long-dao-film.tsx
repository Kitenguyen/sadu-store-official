import { useEffect, useState } from "react";
import { assetUrl, withBasePath } from "../lib/site";
import { isTetFilmUnlocked, TET_FILM_UNLOCK_EVENT } from "../lib/tet-film-access";

const EPISODES = Array.from({ length: 10 }, (_, index) => {
  const number = String(index + 1).padStart(2, "0");
  return {
    id: number,
    title: `Tập ${index + 1}`,
    poster: assetUrl(`/assets/nha-long-dao/posters/tap-${number}.webp`),
    video: assetUrl(`/assets/nha-long-dao/videos/tap-${number}.mp4`),
  };
});

export function NhaLongDaoPromo() {
  return (
    <section className="bg-[#120d09] px-5 py-14 md:px-10 md:py-24">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-[28px] border border-[#d6b36a]/22 bg-[linear-gradient(120deg,#1a130e,#2d1d12_52%,#123222)] p-5 shadow-[0_40px_90px_-50px_rgba(0,0,0,0.9)] md:p-10">
        <div className="absolute -right-28 -top-36 h-96 w-96 rounded-full bg-[#d6a23d]/16 blur-3xl" />
        <div className="relative grid items-center gap-7 md:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f1ce83]">SADU presents</p>
            <h2 className="mt-3 max-w-lg text-[2rem] font-bold leading-tight tracking-tight text-[#fff7e8] md:text-4xl">
              Nhà Lòng Đào — Chuyện nhà, chuyện sức khỏe
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-7 text-[#f7e8ce]/72 md:text-base">
              Trọn bộ 10 tập phim ngắn từ SADU, dành cho những phút nghỉ ngơi và những câu chuyện gần gũi của gia đình Việt.
            </p>
            <a
              href={withBasePath("/nha-long-dao")}
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#e7bd57] px-6 py-3 text-sm font-semibold text-[#1d160c] transition hover:brightness-105"
            >
              Xem trọn bộ phim
            </a>
          </div>
          <a href={withBasePath("/nha-long-dao")} className="group relative aspect-[16/10] overflow-hidden rounded-[22px] border border-white/12 bg-[#21160f]">
            <img src={EPISODES[0].poster} alt="Nhà Lòng Đào tập 1" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.28),transparent_60%)]" />
            <span className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full border border-white/50 bg-black/35 text-xl text-white backdrop-blur-sm">▶</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function NhaLongDaoEpisodes() {
  const [hasAccess, setHasAccess] = useState(isTetFilmUnlocked);

  useEffect(() => {
    const syncAccess = () => setHasAccess(isTetFilmUnlocked());
    window.addEventListener(TET_FILM_UNLOCK_EVENT, syncAccess);
    window.addEventListener("storage", syncAccess);
    return () => {
      window.removeEventListener(TET_FILM_UNLOCK_EVENT, syncAccess);
      window.removeEventListener("storage", syncAccess);
    };
  }, []);

  return (
    <section id="nha-long-dao" className="relative overflow-hidden bg-[#220608] px-5 py-10 text-[#fff7e8] md:px-10 md:py-22">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_18%,rgba(231,181,77,0.18),transparent_26%),radial-gradient(circle_at_82%_72%,rgba(86,23,19,0.56),transparent_32%)]" />
      <div className="relative mx-auto max-w-[1240px]">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#ffe09a]">Phim Tết SADU · 10 tập</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-5xl">Nhà Lòng Đào — Tết này, nói thương thành lời.</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#ffe8ce]/78 md:text-base">Chọn một tập để xem câu chuyện về những hộp trứng, những lời thương và bữa cơm đoàn viên.</p>
          </div>
          <a href={withBasePath("/nha-long-dao")} className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#f6c75e]/45 bg-[#f6b81e] px-5 py-2.5 text-sm font-bold text-[#3b0808] transition hover:brightness-105">Xem trọn bộ</a>
        </div>
        <div className="scrollbar-none -mx-5 mt-7 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-8 md:grid md:grid-cols-3 md:gap-3 md:overflow-visible md:px-0 md:pb-0 lg:grid-cols-5">
          {EPISODES.map((episode, index) => {
            const locked = index >= 6 && !hasAccess;
            const href = locked ? `${withBasePath("/egg")}#featured-collection` : `${withBasePath("/nha-long-dao")}?tap=${episode.id}`;
            return (
            <a key={episode.id} href={href} className="group relative w-[43vw] max-w-[11rem] shrink-0 snap-start overflow-hidden rounded-2xl border border-white/12 bg-black/20 shadow-[0_20px_45px_-28px_rgba(0,0,0,0.9)] md:w-auto md:max-w-none md:shrink">
              <img src={episode.poster} alt={`Nhà Lòng Đào ${episode.title}`} loading="lazy" className={`aspect-[3/4] w-full object-cover transition duration-500 group-hover:scale-105 ${locked ? "opacity-45" : ""}`} />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/38 to-transparent px-3 pb-3 pt-12">
                <div className="flex items-center justify-between gap-2"><span className="text-sm font-bold">{episode.title}</span><span className="flex h-7 w-7 items-center justify-center rounded-full border border-white/55 bg-white/14 text-[11px]">{locked ? "🔒" : "▶"}</span></div>
                {locked ? <p className="mt-1 text-[10px] font-medium leading-4 text-[#ffe09a]">Đặt 1 đơn để mở ngay<br />hoặc chờ 25/12</p> : null}
              </div>
            </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function NhaLongDaoFilmPage() {
  const [activeId, setActiveId] = useState(() => {
    if (typeof window === "undefined") return "01";
    const requested = new URLSearchParams(window.location.search).get("tap");
    const requestedIsLocked = requested !== null && Number(requested) >= 7 && !isTetFilmUnlocked();
    return !requestedIsLocked && EPISODES.some((episode) => episode.id === requested) ? requested! : "01";
  });
  const [hasAccess, setHasAccess] = useState(isTetFilmUnlocked);
  const activeEpisode = EPISODES.find((episode) => episode.id === activeId) ?? EPISODES[0];

  useEffect(() => {
    const syncAccess = () => setHasAccess(isTetFilmUnlocked());
    window.addEventListener(TET_FILM_UNLOCK_EVENT, syncAccess);
    window.addEventListener("storage", syncAccess);
    return () => {
      window.removeEventListener(TET_FILM_UNLOCK_EVENT, syncAccess);
      window.removeEventListener("storage", syncAccess);
    };
  }, []);

  return (
    <main className="min-h-dvh bg-[#110c08] pb-20 pt-24 text-[#fff7e8] md:pt-28">
      <div className="mx-auto max-w-[1180px] px-5 md:px-10">
        <a href={withBasePath("/")} className="inline-flex items-center gap-2 text-sm font-medium text-[#f1ce83] hover:text-[#ffe7ae]">← Trở về SADU Store</a>
        <div className="mt-7 grid gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          <section>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#f1ce83]">SADU presents</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight md:text-5xl">Nhà Lòng Đào</h1>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-[#f7e8ce]/74 md:text-base">Trọn bộ 10 tập phim ngắn. Chọn một tập để xem, video chỉ bắt đầu tải khi bạn mở tập đó.</p>
            <div className="mt-6 overflow-hidden rounded-[24px] border border-[#d6b36a]/22 bg-black shadow-[0_35px_80px_-40px_rgba(0,0,0,0.95)]">
              <video key={activeEpisode.id} className="aspect-[9/16] max-h-[72dvh] w-full bg-black object-contain" controls playsInline preload="metadata" poster={activeEpisode.poster}>
                <source src={activeEpisode.video} type="video/mp4" />
                Trình duyệt của bạn không hỗ trợ phát video.
              </video>
            </div>
            <h2 className="mt-5 text-xl font-semibold">{activeEpisode.title}</h2>
          </section>
          <aside className="rounded-[24px] border border-white/8 bg-white/4 p-3 md:p-4">
            <div className="mb-3 flex items-center justify-between"><h2 className="font-semibold">Danh sách tập</h2><span className="text-xs text-[#f1ce83]">10 tập</span></div>
            <div className="grid max-h-[62dvh] grid-cols-2 gap-2 overflow-y-auto pr-1 lg:grid-cols-1">
              {EPISODES.map((episode, index) => {
                const active = episode.id === activeId;
                const locked = index >= 6 && !hasAccess;
                return (
                  <button key={episode.id} type="button" disabled={locked} onClick={() => { setActiveId(episode.id); window.history.replaceState(null, "", `${withBasePath("/nha-long-dao")}?tap=${episode.id}`); }} className={`group flex items-center gap-3 rounded-2xl p-2 text-left transition ${locked ? "cursor-not-allowed opacity-45" : active ? "bg-[#d6a23d]/20 ring-1 ring-[#e7bd57]/42" : "hover:bg-white/7"}`}>
                    <img src={episode.poster} alt="" loading="lazy" className="aspect-[9/12] w-12 rounded-lg object-cover" />
                    <span className="text-sm font-semibold text-[#fff7e8]">{episode.title}{locked ? " · 🔒" : ""}</span>
                  </button>
                );
              })}
            </div>
            {!hasAccess ? <a href={`${withBasePath("/egg")}#featured-collection`} className="mt-4 block rounded-2xl border border-[#f1ce83]/30 bg-[#e7bd57]/12 p-3 text-xs leading-5 text-[#ffe8b0] transition hover:bg-[#e7bd57]/20">Tập 7–10 sẽ tự mở ngày 25/12, hoặc mở ngay sau khi bạn đặt đơn thành công. → Đặt trứng Tết</a> : null}
          </aside>
        </div>
      </div>
    </main>
  );
}
