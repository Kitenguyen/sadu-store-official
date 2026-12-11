import { useEffect, useMemo, useState } from "react";
import { useCart } from "../lib/cart-context";
import { formatVnd, products } from "../lib/products";
import { assetUrl, withBasePath } from "../lib/site";
import { TET_OFFERS } from "../data/tet-offers";

const heroImage = assetUrl("/assets/tet-egg/tet-egg-carton-v3.webp");
const productImages = [
  assetUrl("/assets/tet-egg/tet-egg-carton-v3.webp"),
  assetUrl("/assets/tet-egg/tet-egg-gift-box-v2.webp"),
  assetUrl("/assets/tet-egg/tui-qua-tet-sadu-768.webp"),
];

function scrollToOffers() {
  document.querySelector("#tet-offers")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function ZaloLink({ className, label = "Nhắn Zalo đặt nhanh" }: { className: string; label?: string }) {
  const [notice, setNotice] = useState("");
  const href = TET_OFFERS.zaloUrl;
  return (
    <a
      href={href}
      className={className}
      onClick={() => {
        const code = `TET27-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
        try { window.sessionStorage.setItem("sadu_tet_contact_code", code); } catch { /* no storage */ }
        setNotice(`Mã hỗ trợ ${code} đã được lưu cho cuộc trò chuyện Zalo.`);
      }}
    >
      {label}
      {notice ? <span className="sr-only" role="status">{notice}</span> : null}
    </a>
  );
}

function OfferCard({ offer, featured = false, imageIndex = 0 }: { offer: (typeof TET_OFFERS.offers)[number]; featured?: boolean; imageIndex?: number }) {
  const { checkoutNow } = useCart();
  const product = products.find((item) => item.id === offer.productId);
  return (
    <article className={`overflow-hidden rounded-3xl border shadow-xl ${featured ? "border-[#f6ca67] bg-[#204b36]" : "border-white/15 bg-[#123020]"}`}>
      <img src={productImages[imageIndex]} loading="lazy" decoding="async" alt={`Túi quà Tết SADU ${offer.name}`} className="h-56 w-full object-cover" />
      <div className="p-6">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#f6ca67]">Quà Tết SADU</p>
      <h3 className="mt-3 text-2xl font-semibold text-white">{offer.name}</h3>
      <p className="mt-2 text-sm leading-6 text-white/75">{offer.note}</p>
      <div className="mt-5 flex items-end gap-3">
        <span className="text-3xl font-bold text-[#ffe2a2]">{offer.price ? formatVnd(offer.price) : "Liên hệ"}</span>
        {offer.price ? <span className="pb-1 text-xs text-white/60">đã gồm quà theo combo</span> : null}
      </div>
      {product ? (
        <button onClick={() => checkoutNow(product.id)} className="mt-6 min-h-12 w-full rounded-full bg-[#f6ca67] px-5 font-semibold text-[#173426] transition hover:bg-[#ffe2a2]">
          Chọn túi quà
        </button>
      ) : (
        <ZaloLink className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full border border-[#f6ca67] px-5 font-semibold text-[#ffe2a2]" label="Nhận báo giá" />
      )}</div>
    </article>
  );
}

function CompanyCertificates() {
  const items = [
    ["/assets/certifications/thuong-hieu-vang-2024.jpg", "Thương hiệu vàng 2024"],
    ["/assets/certifications/an-toan-thuc-pham-2023.jpg", "Chứng nhận an toàn thực phẩm 2023"],
    ["/assets/certifications/top-2-2025.jpg", "Top 2 năm 2025"],
  ];
  return <section className="bg-[#f8f1e4] px-5 py-16 text-[#173426]"><div className="mx-auto max-w-6xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a16d17]">Niềm tin SADU</p><h2 className="mt-2 text-3xl font-semibold">Chứng nhận cấp công ty</h2><div className="mt-8 grid gap-5 sm:grid-cols-3">{items.map(([image, title]) => <figure key={image} className="overflow-hidden rounded-2xl bg-white p-4 shadow-sm"><img loading="lazy" src={assetUrl(image)} alt={title} className="h-52 w-full object-contain" /><figcaption className="mt-3 text-center text-sm font-medium">{title}</figcaption></figure>)}</div></div></section>;
}

export function EggTet2027Page() {
  const [sticky, setSticky] = useState(false);
  const [b2b, setB2b] = useState({ name: "", phone: "", quantity: "", consent: false });
  const b2bValid = Boolean(b2b.name.trim()) && /^(0|\+84)[0-9]{9,10}$/.test(b2b.phone.replace(/[.\s-]/g, "")) && b2b.consent;
  const productsList = useMemo(() => TET_OFFERS.offers.filter((offer) => offer.productId), []);
  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > window.innerHeight * 0.65);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return <>
    <section className="overflow-hidden bg-[#0b2518] px-5 pb-14 pt-10 md:px-10 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-[1fr_1.05fr]">
        <div className="order-2 md:order-1"><p className="text-sm font-bold uppercase tracking-[0.2em] text-[#f6ca67]">Tết 2027 · SADU</p><h1 className="mt-4 max-w-xl text-4xl font-semibold leading-tight text-white md:text-6xl">Quà Tết cho bố mẹ: túi quà trứng gà SADU</h1><p className="mt-5 text-xl text-[#ffe2a2]">Tết này, nói thương thành lời.</p><p className="mt-5 max-w-xl leading-7 text-white/75">Một túi quà gọn gàng để mang về nhà, cùng trứng gà SADU cho bữa cơm đầu năm.</p><div className="mt-8 flex flex-wrap gap-3"><button onClick={scrollToOffers} className="min-h-12 rounded-full bg-[#f6ca67] px-6 font-semibold text-[#173426]">Chọn túi quà</button><ZaloLink className="inline-flex min-h-12 items-center rounded-full border border-[#f6ca67] px-6 font-semibold text-[#ffe2a2]" /></div><p className="mt-5 text-sm text-white/60">{TET_OFFERS.deliveryDeadlineText}</p></div>
        <div className="order-1 overflow-hidden rounded-3xl bg-[#164127] shadow-2xl md:order-2"><img src={heroImage} width="1254" height="1254" fetchPriority="high" decoding="async" alt="Hộp trứng gà SADU trong không khí Tết" className="aspect-square w-full object-cover" /></div>
      </div>
    </section>
    <section className="bg-[#f8f1e4] px-5 py-14 text-[#173426]"><div className="mx-auto grid max-w-5xl items-center gap-8 md:grid-cols-[1fr_.8fr]"><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a16d17]">Câu chuyện sản phẩm</p><h2 className="mt-2 text-3xl font-semibold">Trứng gà SADU – chọn gọn, trao ấm</h2><p className="mt-4 max-w-3xl leading-7 text-[#31533d]">Túi quà là lời chúc bình dị cho gia đình ngày Tết. SADU chuẩn bị theo từng công đoạn để quà đến tay người nhận chỉn chu và dễ trao gửi.</p><ol className="mt-8 grid gap-4 sm:grid-cols-2">{[["01","Chọn trứng"],["02","Chuẩn bị túi quà"],["03","Đóng gói"],["04","Giao đến tay người nhận"]].map(([number,label]) => <li key={number} className="rounded-2xl bg-white p-5 shadow-sm"><span className="font-bold text-[#a16d17]">{number}</span><p className="mt-2 font-semibold">{label}</p></li>)}</ol></div><img src={assetUrl("/assets/tet-egg/tui-qua-tet-sadu-768.webp")} loading="lazy" decoding="async" alt="Túi quà trứng SADU thực tế" className="w-full rounded-3xl object-cover shadow-lg" /></div></section>
    <section id="tet-offers" className="scroll-mt-20 bg-[#173426] px-5 py-16"><div className="mx-auto max-w-6xl"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f6ca67]">Ưu đãi theo combo</p><h2 className="mt-2 text-3xl font-semibold text-white">Chọn túi quà Tết</h2><div className="mt-8 grid gap-5 md:grid-cols-3">{TET_OFFERS.offers.map((offer, index) => <OfferCard key={offer.id} offer={offer} featured={index === 1} imageIndex={index} />)}</div><p className="mt-5 text-sm text-white/60">Giá và ưu đãi có thể được cập nhật theo chính sách chiến dịch.</p></div></section>
    <section className="bg-[#fffaf1] px-5 py-16 text-[#173426]"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2"><div><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#a16d17]">Góc Tết SADU</p><h2 className="mt-2 text-3xl font-semibold">Tết ấm nhà, trọn vị lành</h2><p className="mt-4 leading-7 text-[#31533d]">Khám phá hành trình “Đập trứng nhận quà”: chọn túi quà, lưu khoảnh khắc trao tặng và nhận thêm bất ngờ từ SADU.</p><button onClick={scrollToOffers} className="mt-6 rounded-full bg-[#173426] px-6 py-3 font-semibold text-white">Khám phá quà Tết</button></div><div className="rounded-3xl bg-[#f2e5ce] p-7"><h3 className="text-xl font-semibold">Quà Tết doanh nghiệp</h3><p className="mt-2 text-sm text-[#31533d]">{TET_OFFERS.b2b.volumeOffer}</p><div className="mt-5 grid gap-3"><input value={b2b.name} onChange={(e) => setB2b({...b2b,name:e.target.value})} aria-label="Họ tên" placeholder="Họ tên" className="min-h-11 rounded-xl border border-[#173426]/20 bg-white px-4" /><input value={b2b.phone} onChange={(e) => setB2b({...b2b,phone:e.target.value})} inputMode="tel" aria-label="Số điện thoại" placeholder="Số điện thoại" className="min-h-11 rounded-xl border border-[#173426]/20 bg-white px-4" /><input value={b2b.quantity} onChange={(e) => setB2b({...b2b,quantity:e.target.value})} inputMode="numeric" aria-label="Số lượng dự kiến" placeholder="Số lượng dự kiến" className="min-h-11 rounded-xl border border-[#173426]/20 bg-white px-4" /><label className="flex gap-2 text-xs"><input type="checkbox" checked={b2b.consent} onChange={(e) => setB2b({...b2b,consent:e.target.checked})} /> Tôi đồng ý để SADU liên hệ tư vấn.</label><a aria-disabled={!b2bValid} href={b2bValid ? `${TET_OFFERS.zaloUrl}?text=${encodeURIComponent(`Tôi là ${b2b.name}, cần tư vấn quà Tết SADU số lượng ${b2b.quantity || "chưa xác định"}.`)}` : undefined} className={`inline-flex min-h-11 items-center justify-center rounded-full font-semibold ${b2bValid ? "bg-[#173426] text-white" : "bg-black/10 text-black/40"}`}>Gửi nhu cầu qua Zalo</a></div></div></div></section>
    <CompanyCertificates />
    <section className="bg-[#0b2518] px-5 py-14 text-white"><div className="mx-auto max-w-5xl text-center"><p className="text-sm font-bold uppercase tracking-[0.18em] text-[#f6ca67]">SADU Films</p><h2 className="mt-2 text-3xl font-semibold">Nhà Lòng Đào</h2><p className="mx-auto mt-4 max-w-2xl text-white/75">Phim Tết dành cho những điều thương chưa kịp nói. Xem trọn 10 tập trong không gian phim Tết SADU.</p><a href={withBasePath("/nha-long-dao")} className="mt-6 inline-flex rounded-full border border-[#f6ca67] px-6 py-3 font-semibold text-[#ffe2a2]">Xem phim Tết</a></div></section>
    {sticky ? <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[#0b2518]/95 p-3 backdrop-blur md:hidden"><div className="mx-auto flex max-w-lg gap-2"><button onClick={scrollToOffers} className="min-h-11 flex-1 rounded-full bg-[#f6ca67] px-3 text-sm font-bold text-[#173426]">Chọn túi quà</button><ZaloLink className="inline-flex min-h-11 flex-1 items-center justify-center rounded-full border border-[#f6ca67] px-3 text-sm font-bold text-[#ffe2a2]" label="Nhắn Zalo" /></div></div> : null}
  </>;
}
