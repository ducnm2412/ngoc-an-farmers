import Image from "next/image";
import Link from "next/link";
import { GROUPS, subHref } from "@/lib/catalog";
import { PAYMENT_METHODS, SITE } from "@/lib/site";
import { POLICY } from "@/lib/policy";
import {
  CameraIcon,
  FacebookIcon,
  PhoneIcon,
  PinIcon,
  ShieldIcon,
  TiktokIcon,
  TruckIcon,
  LeafIcon,
} from "@/components/icons";

const FEATURES = [
  {
    icon: TruckIcon,
    title: "Giao hỏa tốc 120–180 phút",
    text: "Nội thành TP.HCM với mẫu có sẵn; miễn phí đơn từ 600.000đ trong 5 km.",
  },
  {
    icon: CameraIcon,
    title: "Duyệt ảnh trước khi giao",
    text: "Shop gửi ảnh/video thành phẩm qua Zalo để bạn xem trước khi xuất kho.",
  },
  {
    icon: LeafIcon,
    title: "Ưu tiên hàng Việt",
    text: "Nông sản VietGAP, OCOP, hàng xuất khẩu — nguồn gốc rõ ràng.",
  },
  {
    icon: ShieldIcon,
    title: "Đổi mới hoặc hoàn tiền",
    text: "Lỗi do vận chuyển hay chất lượng: đổi tương đương hoặc hoàn 100% trong 12 giờ.",
  },
];

export function FeatureStrip() {
  return (
    <section className="border-y border-line bg-white">
      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex gap-3.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-cream text-clay">
              <Icon className="size-6" />
            </span>
            <div>
              <h3 className="font-semibold text-earth-dark">{title}</h3>
              <p className="mt-0.5 text-sm leading-relaxed text-muted">{text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-earth-dark text-cream/85">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="inline-block rounded-xl bg-cream px-4 py-3">
            <Image src="/logo/logo-ngang.png" alt="Ngọc An Farmers Market" width={720} height={227} className="h-12 w-auto" />
          </div>
          <p className="mt-4 font-display text-lg text-sand italic">“{SITE.tagline}”</p>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li className="flex gap-2.5">
              <PinIcon className="mt-0.5 size-4 shrink-0 text-sand" />
              <a href={SITE.mapsUrl} target="_blank" rel="noopener" className="hover:text-white">
                {SITE.address}
              </a>
            </li>
            <li className="flex gap-2.5">
              <PhoneIcon className="mt-0.5 size-4 shrink-0 text-sand" />
              <a href={`tel:${SITE.phoneTel}`} className="hover:text-white">
                {SITE.phoneDisplay} (gọi / Zalo)
              </a>
            </li>
          </ul>
          <div className="mt-5 flex gap-3">
            <a href={SITE.facebookUrl} target="_blank" rel="noopener" aria-label="Facebook" className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-clay">
              <FacebookIcon className="size-5" />
            </a>
            <a href={SITE.tiktokUrl} target="_blank" rel="noopener" aria-label="TikTok" className="grid size-9 place-items-center rounded-full bg-white/10 hover:bg-clay">
              <TiktokIcon className="size-4.5" />
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Danh mục</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {GROUPS.map((g) => (
              <li key={g.slug}>
                <Link href={subHref(g.slug, [])} className="hover:text-white">
                  {g.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Chính sách</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {POLICY.slice(0, 7).map((p) => (
              <li key={p.id}>
                <Link href={`/chinh-sach#${p.id}`} className="hover:text-white">
                  {p.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-lg text-white">Ngọc An</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link href="/gioi-thieu" className="hover:text-white">Câu chuyện Ngọc An</Link></li>
            <li><Link href="/lien-he" className="hover:text-white">Liên hệ & bản đồ</Link></li>
            <li><Link href="/lien-he#doanh-nghiep" className="hover:text-white">Báo giá doanh nghiệp</Link></li>
            <li><Link href="/gio-hang" className="hover:text-white">Giỏ hàng</Link></li>
          </ul>
          <h3 className="mt-6 font-display text-lg text-white">Thanh toán</h3>
          <ul className="mt-3 flex flex-wrap gap-2 text-xs">
            {PAYMENT_METHODS.map((m) => (
              <li key={m} className="rounded-full border border-cream/25 px-2.5 py-1">
                {m}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-xs text-cream/60">
          © 2026 Ngọc An Farmers Market. Bản demo — hình ảnh minh họa, giá tham khảo; shop xác nhận giá khi chốt đơn.
        </p>
      </div>
    </footer>
  );
}
