import { useState } from "react";
import { assetUrl, withBasePath } from "../lib/site";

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

export function NhaLongDaoFilmPage() {
  const [activeId, setActiveId] = useState("01");
  const activeEpisode = EPISODES.find((episode) => episode.id === activeId) ?? EPISODES[0];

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
              {EPISODES.map((episode) => {
                const active = episode.id === activeId;
                return (
                  <button key={episode.id} type="button" onClick={() => setActiveId(episode.id)} className={`group flex items-center gap-3 rounded-2xl p-2 text-left transition ${active ? "bg-[#d6a23d]/20 ring-1 ring-[#e7bd57]/42" : "hover:bg-white/7"}`}>
                    <img src={episode.poster} alt="" loading="lazy" className="aspect-[9/12] w-12 rounded-lg object-cover" />
                    <span className="text-sm font-semibold text-[#fff7e8]">{episode.title}</span>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
