import Image from "next/image";
import Link from "next/link";
import { byOccasion, featured, GROUPS, OCCASIONS, productsIn, subHref, toSummary } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { HeroSlider, type Promo, type Slide } from "@/components/home/HeroSlider";
import { CollectionSection, TileGridSection } from "@/components/home/Sections";
import { OccasionBanner, OccasionTiles, type OccasionSlide } from "@/components/home/OccasionBanner";
import { GiftIcon, ZaloIcon } from "@/components/icons";

const TC = "/trai-cay-tuoi";
const HT = "/hoa-tuoi";

/** Banner quà theo dịp lễ — xếp theo mùa, bắt đầu từ Tết. */
const OCCASION_SLIDES: OccasionSlide[] = [
  {
    slug: "tet",
    tab: "Tết",
    eyebrow: "Mùa quà Tết",
    title: ["Quà Tết", "Sum vầy"],
    badge: "Đặt sớm · Giao đúng ngày",
    perks: [["Thiết kế giỏ quà", "Theo yêu cầu"], ["Chậu lan hồ điệp", "Chưng Tết"], ["Mâm ngũ quả", "Cúng giao thừa"], ["Quà doanh nghiệp", "Báo giá riêng"]],
    images: [`${HT}/lan-ho-diep/7525_chau-lan-ho-diep-tet-phat-tai.webp`, `${TC}/nhap-khau/dong-203_hop-qua-tet-nho-sua-cao-cap.jpg`, `${TC}/mam-cung-le/dong-141_mam-ngu-qua-tet.jpg`],
    accent: "#b3261e",
    accent2: "#cf4a24",
    bg: "linear-gradient(100deg, #fff1df 0%, #fff8ec 60%, #ffe9d2 100%)",
  },
  {
    slug: "14-2",
    tab: "14/2",
    eyebrow: "Valentine",
    title: ["Valentine", "Ngọt ngào"],
    badge: "14 · 02",
    perks: [["Bó hoa hồng", "Tặng người thương"], ["Kèm thiệp", "Lời nhắn riêng"], ["Giao hỏa tốc", "120–180 phút"], ["Gửi ảnh", "Trước khi giao"]],
    images: [`${HT}/hoa-valentine/4175_yeu-kieu.webp`, `${HT}/hoa-sinh-nhat/5368_mau-tinh-yeu.webp`, `${HT}/hoa-valentine/4182_hong-diu-dang.webp`],
    accent: "#b0204f",
    accent2: "#d6456f",
    bg: "linear-gradient(100deg, #fde9ee 0%, #fff6f7 60%, #fce3ea 100%)",
  },
  {
    slug: "8-3",
    tab: "8/3",
    eyebrow: "Quốc tế Phụ nữ",
    title: ["Mừng 8/3", "Tôn vinh nàng"],
    badge: "08 · 03",
    perks: [["Hoa tươi", "Bó & giỏ hoa"], ["Giỏ trái cây", "Kết hợp hoa"], ["Kèm thiệp", "Lời nhắn riêng"], ["Miễn phí giao", "Đơn từ 600K"]],
    images: [`${HT}/hoa-huong-duong/5298_my-sunshine.webp`, `${HT}/hoa-sinh-nhat/4170_passionate-heart.webp`, `${HT}/hoa-huong-duong/6223_huong-he.webp`],
    accent: "#a63a5c",
    accent2: "#c4703d",
    bg: "linear-gradient(100deg, #fdebef 0%, #fff7f2 60%, #fbe6dc 100%)",
  },
  {
    slug: "khai-truong",
    tab: "Khai trương",
    eyebrow: "Khai trương",
    title: ["Khai trương", "Hồng phát"],
    badge: "Kệ hoa · Lẵng hoa",
    perks: [["Kệ hoa", "Chúc mừng"], ["Cây phong thủy", "Tài lộc"], ["Giao đúng giờ", "Lễ khai trương"], ["Gửi ảnh", "Trước khi giao"]],
    images: [`${HT}/hoa-khai-truong/4130_hoa-khai-truong-dai-loi.webp`, `${HT}/hoa-khai-truong/4126_hoa-khai-truong-khoi-sac.webp`, `${HT}/hoa-khai-truong/4137_hoa-khai-truong-tan-loc.webp`],
    accent: "#9a5b12",
    accent2: "#cf4a24",
    bg: "linear-gradient(100deg, #fff4dd 0%, #fffaf0 60%, #fbecc8 100%)",
  },
  {
    slug: "sinh-nhat",
    tab: "Sinh nhật",
    eyebrow: "Sinh nhật",
    title: ["Mừng", "Sinh nhật"],
    badge: "Giao trong ngày",
    perks: [["Bó hoa tươi", "Hướng dương, hồng"], ["Giỏ trái cây", "Kết hợp hoa"], ["Kèm thiệp", "Lời chúc riêng"], ["Giao hỏa tốc", "120–180 phút"]],
    images: [`${HT}/hoa-huong-duong/4172_sunny.webp`, `${HT}/hoa-sinh-nhat/4166_do-nong-nan.webp`, `${HT}/hoa-huong-duong/6390_giac-mo-nho-be.webp`],
    accent: "#a8592c",
    accent2: "#d19a2c",
    bg: "linear-gradient(100deg, #fff4dd 0%, #fffaf2 60%, #fdebd0 100%)",
  },
  {
    slug: "20-10",
    tab: "20/10",
    eyebrow: "Phụ nữ Việt Nam",
    title: ["Mừng 20/10", "Gửi yêu thương"],
    badge: "20 · 10",
    perks: [["Hoa tươi", "Bó & giỏ hoa"], ["Giỏ quà", "Trái cây Việt"], ["Kèm thiệp", "Lời nhắn riêng"], ["Miễn phí giao", "Đơn từ 600K"]],
    images: [`${HT}/hoa-huong-duong/4245_chao-ngay-moi.webp`, `${HT}/hoa-sinh-nhat/4252_gio-hoa-de-thuong.webp`, `${HT}/hoa-sinh-nhat/7358_kieu-diem.webp`],
    accent: "#9c3d63",
    accent2: "#c4703d",
    bg: "linear-gradient(100deg, #fbeaf0 0%, #fff7f2 60%, #f8e3d6 100%)",
  },
  {
    slug: "20-11",
    tab: "20/11",
    eyebrow: "Nhà giáo Việt Nam",
    title: ["Tri ân", "Thầy cô"],
    badge: "20 · 11",
    perks: [["Bó hoa", "Tri ân"], ["Giỏ trái cây", "Kết hợp hoa"], ["Đặt số lượng", "Báo giá riêng"], ["Gửi ảnh", "Trước khi giao"]],
    images: [`${HT}/hoa-huong-duong/5439_toa-nang.webp`, `${HT}/hoa-huong-duong/4256_gio-hoa-nu-cuoi.webp`, `${HT}/hoa-huong-duong/6383_lan-toa-uoc-mo.webp`],
    accent: "#2f6a4a",
    accent2: "#c4703d",
    bg: "linear-gradient(100deg, #eef5e8 0%, #fbf9f0 60%, #f3ecd6 100%)",
  },
  {
    slug: "cung-gio",
    tab: "Cúng giỗ",
    eyebrow: "Mâm cúng lễ",
    title: ["Trọn lễ nghi", "Tâm an thành kính"],
    badge: "Rằm · Giỗ · Tất niên",
    perks: [["Mâm ngũ quả", "Chọn quả đẹp"], ["Giỏ trái cây", "Cúng giỗ"], ["Kết hợp hoa", "Cúng lễ"], ["Gửi ảnh", "Trước khi giao"]],
    images: [`${TC}/mam-cung-le/dong-138_mam-trai-cay-cao-cap.jpg`, `${TC}/mam-cung-le/dong-140_mam-ngu-qua-nhap-khau.jpg`, `${TC}/mam-cung-le/dong-142_gio-trai-cay-cung-gio.jpg`],
    accent: "#7b4f32",
    accent2: "#a8592c",
    bg: "linear-gradient(100deg, #f6ecdf 0%, #fbf7f0 60%, #f1e2cc 100%)",
  },
];

const OCCASION_TILES = OCCASIONS.map((o) => ({
  slug: o.slug,
  name: o.name,
  image: OCCASION_SLIDES.find((s) => s.slug === o.slug)?.images[0] ?? byOccasion(o.slug).find((p) => p.images.length)?.images[0] ?? null,
}));

const SLIDES: Slide[] = [
  {
    eyebrow: "Ngọc An Farmers Market",
    title: SITE.heroSlogan,
    cta: { label: "Mua sắm ngay", href: subHref("trai-cay-tuoi", ["qua-tang"]) },
    image: `${TC}/qua-tang/dong-178_gio-trai-cay-mung-giang-sinh.jpg`,
    tone: "#553522",
  },
  {
    eyebrow: "Hoa tươi & quà tặng",
    title: "Gửi trọn yêu thương – thay lời muốn nói",
    cta: { label: "Xem quà tặng", href: subHref("trai-cay-tuoi", ["qua-tang"]) },
    image: `${TC}/qua-tang/dong-184_gio-qua-tet-2024-xuan-nhu-y.jpg`,
    tone: "#8a4a2a",
  },
  {
    eyebrow: "Tinh hoa nông sản Việt",
    title: "Vị lành tự nhiên – tươi mới mỗi ngày",
    cta: { label: "Xem trái cây Việt", href: subHref("trai-cay-tuoi", ["trong-nuoc"]) },
    image: `${TC}/trong-nuoc/dong-035_cam-sanh-mien-tay-loai-1.jpg`,
    tone: "#5d6b2f",
  },
  {
    eyebrow: "Mùa quà Tết",
    title: "Quà Tết sum vầy – trọn vị an khang",
    cta: { label: "Xem quà Tết", href: "/dip/tet" },
    image: `${TC}/qua-tang/dong-215_khay-qua-tet-2024-xuan-phat-loc.jpg`,
    tone: "#8f2a1c",
    position: "center 55%",
  },
];

const PROMOS: Promo[] = [
  {
    title: "Quà Tết doanh nghiệp",
    cta: { label: "Nhận báo giá", href: "/lien-he#doanh-nghiep" },
    bg: "#3f5a34",
    image: `${TC}/qua-tang/dong-212_hop-qua-tet-2024-xuan-phat-tai.jpg`,
  },
  {
    title: "Quà tri ân",
    cta: { label: "Xem mẫu quà", href: subHref("trai-cay-tuoi", ["qua-tang"]) },
    bg: "#b85a2c",
    image: `${TC}/qua-tang/dong-020_hop-qua-trai-cay-mung-ngay-20-11.jpg`,
  },
];

const CIRCLES = [
  { name: "Hoa tươi", path: ["hoa-tuoi"], img: "/hoa-tuoi/hoa-sinh-nhat/7171_vuon-hong.webp" },
  { name: "Trái cây Việt", path: ["trai-cay-tuoi", "trong-nuoc"], img: `${TC}/trong-nuoc/xoai-cat-chu-cao-lanh.png` },
  { name: "Trái cây nhập khẩu", path: ["trai-cay-tuoi", "nhap-khau"], img: `${TC}/nhap-khau/dong-069_tao-envy-size-88-100.jpg` },
  { name: "Mâm cúng lễ", path: ["trai-cay-tuoi", "mam-cung-le"], img: `${TC}/mam-cung-le/dong-141_mam-ngu-qua-tet.jpg` },
  { name: "Sét quà tặng", path: ["trai-cay-tuoi", "qua-tang"], img: `${TC}/qua-tang/dong-226_gio-trai-cay-hoa-tuoi-cao-cap.jpg` },
  { name: "Thực phẩm dinh dưỡng", path: ["thuc-pham-dinh-duong"], img: "/thuc-pham-dinh-duong/thuc-uong-thuc-duong/yen-chung-nhan-sam-hvnest-6-hu_1.png" },
  { name: "Cây xanh phong thủy", path: ["cay-xanh-phong-thuy"], img: "/cay-xanh-phong-thuy/kim-tien-1.jpg" },
  { name: "Phân bón, chậu, đất", path: ["phan-bon-gia-the-chau-dat"], img: "/phan-bon-gia-the-chau-dat/chau-su-trang.jpg" },
  { name: "Nhà Ngọc An", path: ["khac", "nha-ngoc-an"], img: "/san-pham-nha-ngoc-an/smoothie-bowl.jpg" },
];

function pick(group: string, path: string[] = [], n = 4) {
  return featured(productsIn(group, path), n).map(toSummary);
}

export default function Home() {
  const [hoa, , , cayXanh] = GROUPS;
  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-6 md:space-y-12 md:py-8">
      <HeroSlider slides={SLIDES} promos={PROMOS} />

      {/* Danh mục dạng vòng tròn */}
      <nav aria-label="Danh mục nổi bật" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-9 md:px-0">
        {CIRCLES.map((c) => (
          <Link key={c.name} href={subHref(c.path[0], c.path.slice(1))} className="group flex w-24 shrink-0 flex-col items-center gap-2 text-center md:w-auto">
            <span className="relative size-20 overflow-hidden rounded-full border-2 border-sand-soft bg-white shadow-sm transition group-hover:border-clay md:size-24">
              <Image src={c.img} alt="" fill sizes="96px" className="object-cover transition duration-500 group-hover:scale-110" />
            </span>
            <span className="text-[13px] leading-tight font-semibold text-earth-dark group-hover:text-clay">{c.name}</span>
          </Link>
        ))}
      </nav>

      {/* Quà theo dịp lễ */}
      <section className="space-y-5">
        <div className="flex items-end justify-between gap-4">
          <h2 className="flex items-center gap-2 font-display text-2xl text-earth-dark md:text-3xl">
            <GiftIcon className="size-6 text-clay" /> Quà theo dịp lễ
          </h2>
          <Link href="/dip" className="shrink-0 text-sm font-semibold text-clay hover:underline">
            Tất cả dịp →
          </Link>
        </div>
        <OccasionBanner slides={OCCASION_SLIDES} />
        <OccasionTiles items={OCCASION_TILES} />
      </section>

      <CollectionSection
        title="Trái cây Việt"
        slogan="Vị lành tự nhiên – tươi mới mỗi ngày"
        href={subHref("trai-cay-tuoi", ["trong-nuoc"])}
        cover="/anh-the-danh-muc/trai-cay-viet.png"
        color="#7b4f32"
        products={pick("trai-cay-tuoi", ["trong-nuoc"], 4)}
      />
      <CollectionSection
        title="Hoa tươi"
        slogan={hoa.slogan}
        href={subHref("hoa-tuoi", [])}
        cover="/anh-the-danh-muc/hoa-tuoi.png"
        color="#c4703d"
        products={pick("hoa-tuoi", ["hoa-sinh-nhat"], 4)}
      />
      <CollectionSection
        title="Sét quà tặng"
        slogan="Trao gửi yêu thương, đong đầy Bình An"
        href={subHref("trai-cay-tuoi", ["qua-tang"])}
        cover="/anh-the-danh-muc/set-qua-tang.png"
        color="#cf4a24"
        products={pick("trai-cay-tuoi", ["qua-tang", "ket-hop"], 4)}
      />
      <CollectionSection
        title="Mâm cúng lễ"
        slogan="Giữ trọn lễ nghi – tâm an thành kính"
        href={subHref("trai-cay-tuoi", ["mam-cung-le"])}
        cover="/anh-the-danh-muc/mam-cung-le.png"
        color="#553522"
        products={pick("trai-cay-tuoi", ["mam-cung-le"], 4)}
      />
      <CollectionSection
        title="Thực phẩm dinh dưỡng"
        slogan="Đặc sản Việt – tuyển chọn tận tâm"
        href={subHref("thuc-pham-dinh-duong", [])}
        cover="/anh-the-danh-muc/thuc-pham.png"
        color="#a8782a"
        products={pick("thuc-pham-dinh-duong", [], 4)}
      />
      <CollectionSection
        title="Cây xanh, phong thủy"
        slogan={cayXanh.slogan}
        href={subHref("cay-xanh-phong-thuy", [])}
        cover="/anh-the-danh-muc/cay-xanh.png"
        color="#6b5a2e"
        products={pick("cay-xanh-phong-thuy", [], 4)}
      />

      <TileGridSection
        title="Trái cây nhập khẩu"
        subtitle="Nhập khẩu chính ngạch: táo Envy, nho, kiwi, quýt…"
        href={subHref("trai-cay-tuoi", ["nhap-khau"])}
        products={pick("trai-cay-tuoi", ["nhap-khau"], 10)}
      />
      <TileGridSection
        title="Phân bón, giá thể, chậu, đất trồng"
        subtitle="Cho vườn nhà, ban công và chậu cây phong thủy"
        href={subHref("phan-bon-gia-the-chau-dat", [])}
        products={pick("phan-bon-gia-the-chau-dat", [], 10)}
      />

      {/* Doanh nghiệp + thiết kế riêng */}
      <section className="grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl bg-earth p-7 text-cream">
          <SectionHeadingLight title="Quà tặng doanh nghiệp" />
          <p className="mt-2 text-sm leading-relaxed text-cream/85">
            Xuất hóa đơn VAT, chiết khấu theo số lượng, giao đa điểm theo danh sách. Gửi yêu cầu, shop báo giá trong ngày.
          </p>
          <Link href="/lien-he#doanh-nghiep" className="mt-5 inline-block rounded-full bg-cream px-5 py-2 text-sm font-semibold text-earth-dark hover:bg-white">
            Gửi yêu cầu báo giá
          </Link>
        </div>
        <div className="rounded-2xl border-2 border-dashed border-clay/50 bg-white p-7">
          <h2 className="font-display text-2xl text-earth-dark">Đặt mẫu thiết kế riêng</h2>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Lẵng hoa sự kiện, giỏ quà theo ngân sách, mâm lễ theo nghi thức gia đình. Nhắn Zalo kèm ảnh tham khảo — đặt trước tối thiểu 1 ngày.
          </p>
          <a href={SITE.zaloUrl} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#0068ff] px-5 py-2 text-sm font-semibold text-white hover:opacity-90">
            <ZaloIcon className="size-6 text-white" /> Nhắn Zalo {SITE.phoneDisplay}
          </a>
        </div>
      </section>

      <TileGridSection
        title="Sản phẩm nhà Ngọc An"
        subtitle="Nước ép, sinh tố, bowl trái cây, sữa chua, bánh bò nhà làm — đặt trước qua Zalo"
        href={subHref("khac", ["nha-ngoc-an"])}
        products={pick("khac", ["nha-ngoc-an"], 10)}
      />
    </div>
  );
}

function SectionHeadingLight({ title }: { title: string }) {
  return <h2 className="font-display text-2xl text-white">{title}</h2>;
}
