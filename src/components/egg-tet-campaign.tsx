import { assetUrl } from "../lib/site";

const campaignPoints = [
  "Quà Tết thiết thực cho căn bếp gia đình",
  "Trứng gà thảo dược từ trang trại SADU",
  "Combo tiết kiệm, giao tận nơi",
];

export function EggTetCampaign() {
  return (
    <section id="tet-campaign" className="relative overflow-hidden bg-[#260508] py-12 text-[#fff7ea] md:py-18">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_88%_12%,rgba(228,168,46,0.17),transparent_25%),radial-gradient(circle_at_8%_75%,rgba(124,20,23,0.52),transparent_34%)]" />
      <div className="relative mx-auto grid max-w-[1240px] items-center gap-9 px-5 md:grid-cols-[0.92fr_1.08fr] md:px-10">
        <div>
          <p className="inline-flex rounded-full border border-[#f3cd78]/35 bg-[#eeaf37]/13 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#ffe3a2]">
            Tết ấm nhà, trọn vị lành
          </p>
          <h2 className="mt-4 max-w-[15ch] text-3xl font-bold leading-tight tracking-tight md:text-5xl">
            Quà Tết giản dị, gửi trọn sự quan tâm.
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-[#ffe8ce]/78 md:text-lg">
            Lấy cảm hứng từ câu chuyện gia đình trong phim Tết SADU, bộ combo trứng gà thảo dược là món quà gần gũi để mọi bữa cơm đầu năm thêm đủ đầy.
          </p>
          <div className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {campaignPoints.map((point) => (
              <div key={point} className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/6 px-3.5 py-3 text-sm text-[#fff0dc]">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#eab43e] text-xs font-black text-[#380808]">✓</span>
                {point}
              </div>
            ))}
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#featured-collection" className="inline-flex min-h-12 items-center rounded-full bg-[#efbd4d] px-6 py-3 text-sm font-bold text-[#3a0c08] transition hover:brightness-105">
              Chọn combo quà Tết
            </a>
            <a href="#nha-long-dao" className="inline-flex min-h-12 items-center rounded-full border border-[#f5ce78]/40 bg-[#420b0c]/55 px-6 py-3 text-sm font-bold text-[#fff1d7] transition hover:bg-[#5a1112]">
              Xem 10 tập phim
            </a>
          </div>
        </div>

        <div id="tet-film" className="relative overflow-hidden rounded-[28px] border border-[#f5ce78]/25 bg-black shadow-[0_35px_80px_-36px_rgba(0,0,0,0.9)]">
          <video
            controls
            playsInline
            preload="metadata"
            poster={assetUrl("/assets/tet-egg/film-frame-03.jpg")}
            className="aspect-[9/16] max-h-[600px] w-full bg-black object-contain"
          >
            <source src={assetUrl("/assets/tet-egg/sadu-phim-tet.mp4")} type="video/mp4" />
            Trình duyệt của bạn không hỗ trợ phát video.
          </video>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-5 pb-4 pt-14">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#ffe0a0]">Phim Tết SADU</p>
            <p className="mt-1 text-sm text-white/85">Một câu chuyện nhỏ về tình thân và bữa cơm nhà.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
