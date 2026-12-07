import type { Metadata } from "next";
import { SITE } from "@/lib/site";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { B2BForm } from "@/components/B2BForm";
import { FacebookIcon, PhoneIcon, PinIcon, TiktokIcon, ZaloIcon } from "@/components/icons";

export const metadata: Metadata = { title: "Liên hệ" };

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`;
  const card = "flex items-center gap-4 rounded-xl border border-line bg-white p-4 hover:border-clay";
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb items={[{ label: "Liên hệ" }]} />
      <h1 className="mt-4 font-display text-3xl text-earth-dark md:text-4xl">Liên hệ Ngọc An</h1>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-3">
          <a href={SITE.zaloUrl} target="_blank" rel="noopener" className={card}>
            <span className="grid size-12 place-items-center rounded-full bg-[#0068ff] text-white"><ZaloIcon className="size-8" /></span>
            <span><b className="block text-earth-dark">Zalo</b><span className="text-sm text-muted">{SITE.phoneDisplay} — đặt hàng, gửi ảnh mẫu</span></span>
          </a>
          <a href={`tel:${SITE.phoneTel}`} className={card}>
            <span className="grid size-12 place-items-center rounded-full bg-clay text-white"><PhoneIcon className="size-6" /></span>
            <span><b className="block text-earth-dark">Gọi điện</b><span className="text-sm text-muted">{SITE.phoneDisplay}</span></span>
          </a>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener" className={card}>
            <span className="grid size-12 place-items-center rounded-full bg-earth text-white"><PinIcon className="size-6" /></span>
            <span><b className="block text-earth-dark">Cửa hàng</b><span className="text-sm text-muted">{SITE.address}</span></span>
          </a>
          <div className="grid grid-cols-2 gap-3">
            <a href={SITE.facebookUrl} target="_blank" rel="noopener" className={card}>
              <FacebookIcon className="size-7 text-[#1877f2]" /><b className="text-earth-dark">Facebook</b>
            </a>
            <a href={SITE.tiktokUrl} target="_blank" rel="noopener" className={card}>
              <TiktokIcon className="size-6 text-ink" /><b className="text-earth-dark">{SITE.tiktokHandle}</b>
            </a>
          </div>
        </div>
        <iframe
          title="Bản đồ cửa hàng Ngọc An"
          src={mapSrc}
          className="h-80 w-full rounded-2xl border border-line lg:h-full"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <section id="doanh-nghiep" className="mt-10 scroll-mt-44 rounded-2xl border border-line bg-white p-6 md:p-8">
        <h2 className="font-display text-2xl text-earth-dark">Báo giá quà tặng doanh nghiệp</h2>
        <p className="mt-1 mb-5 text-sm text-muted">Xuất hóa đơn VAT, chiết khấu theo số lượng, giao đa điểm theo danh sách.</p>
        <B2BForm />
      </section>
    </div>
  );
}
