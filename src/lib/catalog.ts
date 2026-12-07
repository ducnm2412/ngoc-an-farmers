// Dữ liệu danh mục — chỉ dùng ở Server Components (file JSON khá lớn, không gửi xuống trình duyệt).
import rawProducts from "@/data/products.json";
import type { Group, Occasion, Product, ProductSummary, SubCategory } from "./types";

export const PRODUCTS = rawProducts as Product[];

const T = "/trai-cay-tuoi";

export const GROUPS: Group[] = [
  {
    slug: "hoa-tuoi",
    name: "Hoa tươi",
    short: "Hoa tươi",
    slogan: "Gửi trọn yêu thương – thay lời muốn nói",
    intro:
      "Hoa tuyển chọn nhập mới mỗi ngày, cắm theo dịp: sinh nhật, ngày lễ, khai trương, viếng – cúng lễ.",
    cover: "/hoa-tuoi/hoa-huong-duong/7856_rang-ngoi-nang.webp",
    subs: [
      { slug: "hong-mot-bong", name: "Hồng một bông" },
      { slug: "sen-3-bong", name: "Sen 3 bông" },
      { slug: "bo-hoa-huong-duong", name: "Bó hoa hướng dương" },
      { slug: "hoa-sinh-nhat", name: "Hoa chúc mừng sinh nhật" },
      { slug: "hoa-14-2", name: "Hoa 14/2" },
      { slug: "hoa-8-3-20-10", name: "Hoa 8/3; 20/10" },
      { slug: "hoa-20-11", name: "Hoa 20/11" },
      { slug: "hoa-hon-hop", name: "Hoa hỗn hợp" },
      { slug: "hoa-vieng-cung-le", name: "Hoa viếng, cúng lễ" },
    ],
  },
  {
    slug: "trai-cay-tuoi",
    name: "Trái cây tươi",
    short: "Trái cây",
    slogan: "Vị lành tự nhiên – tươi mới mỗi ngày",
    intro:
      "Ưu tiên nông sản Việt đạt VietGAP, OCOP, hàng xuất khẩu; bên cạnh trái cây nhập khẩu chính ngạch, mâm cúng lễ và sét quà tặng.",
    cover: `${T}/trong-nuoc/dong-030_mang-cut-lai-thieu.jpg`,
    subs: [
      {
        slug: "trong-nuoc",
        name: "Trái cây trong nước",
        children: [
          { slug: "xoai", name: "Xoài cát" },
          { slug: "chuoi", name: "Chuối" },
          { slug: "ca-chua", name: "Cà chua" },
          { slug: "mang-cut", name: "Măng cụt" },
          { slug: "buoi", name: "Bưởi" },
          { slug: "cam", name: "Cam" },
          { slug: "quyt", name: "Quýt" },
          { slug: "nhan", name: "Nhãn" },
          { slug: "thanh-long", name: "Thanh long" },
          { slug: "cha-la", name: "Chà là tươi" },
          { slug: "man", name: "Mận" },
          { slug: "hong", name: "Hồng" },
          { slug: "khac", name: "Trái cây Việt khác" },
        ],
      },
      {
        slug: "nhap-khau",
        name: "Trái cây nhập khẩu",
        children: [
          { slug: "tao-envy", name: "Táo Envy" },
          { slug: "quyt", name: "Quýt" },
          { slug: "nho", name: "Nho" },
          { slug: "kiwi", name: "Kiwi" },
          { slug: "khac", name: "Trái cây nhập khác" },
        ],
      },
      {
        slug: "mam-cung-le",
        name: "Mâm cúng lễ",
        note: "Giao thừa, giỗ, chùa…",
        children: [
          { slug: "trai-cay", name: "Trái cây" },
          { slug: "trai-cay-hoa", name: "Trái cây kết hợp hoa" },
        ],
      },
      {
        slug: "qua-tang",
        name: "Sét quà tặng",
        children: [
          { slug: "hoa", name: "Hoa" },
          { slug: "trai-cay", name: "Trái cây" },
          { slug: "ket-hop", name: "Kết hợp hoa & trái cây" },
        ],
      },
    ],
  },
  {
    slug: "thuc-pham-dinh-duong",
    name: "Thực phẩm dinh dưỡng",
    short: "Thực phẩm",
    slogan: "Tinh hoa nông sản Việt – đặc sản chuẩn OCOP – tuyển chọn tận tâm",
    intro:
      "Thực phẩm thực dưỡng, eat clean, đặc sản vùng miền và nông sản Việt cho bữa ăn lành mạnh.",
    cover: "/thuc-pham-dinh-duong/thuc-uong-thuc-duong/mat-ong-khoai-honey-rung-500ml_1.png",
    subs: [
      { slug: "tra-ca-phe-ca-cao-sam", name: "Trà, cà phê, ca cao, sâm" },
      { slug: "bot-ngu-coc-hat-banh-hat", name: "Bột, ngũ cốc, các loại hạt, bánh hạt" },
      { slug: "trai-cay-say-deo-mut", name: "Trái cây sấy dẻo, mứt" },
      { slug: "hai-san-an-lien", name: "Hải sản ăn liền" },
      { slug: "bo-ga-heo", name: "Bò, gà, heo" },
      { slug: "thuc-uong-thuc-duong", name: "Thức uống thực dưỡng: tỏi đen, sâm, yến, mật ong" },
      { slug: "tinh-dau-tram", name: "Tinh dầu, trầm" },
    ],
  },
  {
    slug: "cay-xanh-phong-thuy",
    name: "Cây xanh, phong thủy",
    short: "Cây xanh",
    slogan: "Khơi nguồn sinh khí – đong đầy tài lộc",
    intro: "Cây phong thủy để bàn, cây trong nhà, chậu quà tặng cho dịp khai trương, tân gia.",
    cover: "/cay-xanh-phong-thuy/kim-tien-1.jpg",
    subs: [
      { slug: "phat-tai-bup-sen", name: "Phát tài búp sen" },
      { slug: "hong-loc", name: "Hồng lộc" },
      { slug: "kim-tien", name: "Kim tiền" },
      { slug: "hanh-phuc", name: "Hạnh phúc" },
      { slug: "song-doi", name: "Sống đời" },
      { slug: "sen-da", name: "Sen đá" },
    ],
  },
  {
    slug: "phan-bon-gia-the-chau-dat",
    name: "Phân bón, giá thể, chậu, đất trồng",
    short: "Phân bón & chậu",
    slogan: "Đất lành cây tốt – vườn nhà xanh tươi",
    intro: "Phân hữu cơ, giá thể, đất sạch và chậu cảnh cho vườn nhà, ban công.",
    cover: "/phan-bon-gia-the-chau-dat/chau-su-trang.jpg",
    subs: [
      { slug: "phan-bon", name: "Phân bón" },
      { slug: "gia-the", name: "Giá thể" },
      { slug: "dat-trong", name: "Đất trồng" },
      { slug: "chau", name: "Chậu" },
    ],
  },
  {
    slug: "khac",
    name: "Khác",
    short: "Khác",
    slogan: "Sản phẩm nhà làm – vị quen mỗi ngày",
    intro: "Sản phẩm nhà Ngọc An (nước ép, bánh bò, yaourt…) và vật dụng thờ cúng.",
    cover: "/san-pham-nha-ngoc-an/smoothie-bowl.jpg",
    subs: [
      { slug: "nha-ngoc-an", name: "Sản phẩm nhà Ngọc An" },
      { slug: "vat-dung-tho-cung", name: "Vật dụng thờ cúng" },
    ],
  },
];

export const OCCASIONS: Occasion[] = [
  { slug: "sinh-nhat", name: "Sinh nhật" },
  { slug: "cung-gio", name: "Cúng lễ, đám giỗ" },
  { slug: "20-11", name: "Nhà giáo 20/11" },
  { slug: "8-3", name: "Quốc tế Phụ nữ 8/3" },
  { slug: "20-10", name: "Phụ nữ Việt Nam 20/10" },
  { slug: "14-2", name: "Valentine 14/2" },
  { slug: "khai-truong", name: "Khai trương" },
  { slug: "tan-gia", name: "Tân gia" },
  { slug: "tet", name: "Tết" },
  { slug: "tham-benh", name: "Thăm bệnh" },
  { slug: "chia-buon", name: "Viếng, chia buồn" },
];

/* ---------- Tra cứu ---------- */

export function getGroup(slug: string) {
  return GROUPS.find((g) => g.slug === slug);
}

export function getOccasion(slug: string) {
  return OCCASIONS.find((o) => o.slug === slug);
}

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

/** Đường dẫn nhóm con → khóa trong dữ liệu: ["trong-nuoc","xoai"] → "trong-nuoc--xoai". */
export function subKey(path: string[]) {
  return path.join("--");
}

export function findSub(group: Group, path: string[]) {
  let list: SubCategory[] | undefined = group.subs;
  const trail: SubCategory[] = [];
  for (const seg of path) {
    const found: SubCategory | undefined = list?.find((s) => s.slug === seg);
    if (!found) return null;
    trail.push(found);
    list = found.children;
  }
  return trail;
}

export function subHref(groupSlug: string, path: string[]) {
  return `/danh-muc/${groupSlug}${path.length ? "/" + path.join("/") : ""}`;
}

export function productsIn(groupSlug: string, path: string[] = []) {
  const key = subKey(path);
  return PRODUCTS.filter(
    (p) => p.group === groupSlug && (path.length === 0 || p.subs.includes(key)),
  );
}

export function countIn(groupSlug: string, path: string[] = []) {
  return productsIn(groupSlug, path).length;
}

/** Mọi đường dẫn nhóm con của một nhóm (dùng cho generateStaticParams). */
export function allSubPaths(group: Group): string[][] {
  const out: string[][] = [];
  const walk = (subs: SubCategory[] | undefined, prefix: string[]) => {
    for (const s of subs ?? []) {
      const path = [...prefix, s.slug];
      out.push(path);
      walk(s.children, path);
    }
  };
  walk(group.subs, []);
  return out;
}

/** Tên nhóm con sâu nhất của sản phẩm, để hiển thị nhãn nhỏ trên thẻ. */
export function subLabel(p: Product) {
  const group = getGroup(p.group);
  if (!group) return "";
  const deepest = [...p.subs].sort((a, b) => b.length - a.length)[0];
  if (!deepest) return group.short;
  const trail = findSub(group, deepest.split("--"));
  return trail?.map((s) => s.name).at(-1) ?? group.short;
}

export function toSummary(p: Product): ProductSummary {
  return {
    id: p.id,
    name: p.name,
    price: p.price,
    oldPrice: p.oldPrice,
    group: p.group,
    subs: p.subs,
    occasions: p.occasions,
    vietnam: p.vietnam,
    ocop: p.ocop,
    image: p.images[0] ?? null,
  };
}

/** Ưu tiên sản phẩm có giá và ảnh, giữ thứ tự gốc. */
export function featured(list: Product[], n: number) {
  const ranked = [...list].sort(
    (a, b) =>
      Number(b.price != null && b.images.length > 0) -
      Number(a.price != null && a.images.length > 0),
  );
  return ranked.slice(0, n);
}

export function byOccasion(slug: string) {
  return PRODUCTS.filter((p) => p.occasions.includes(slug));
}

function fold(s: string) {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");
}

export function search(query: string, groupSlug?: string) {
  const terms = fold(query).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return PRODUCTS.filter((p) => {
    if (groupSlug && p.group !== groupSlug) return false;
    const hay = fold(`${p.name} ${p.description} ${getGroup(p.group)?.name ?? ""}`);
    return terms.every((t) => hay.includes(t));
  });
}

/** Hướng dẫn bảo quản theo nhóm (mục 9, Chính sách bán hàng). */
export function careGuide(groupSlug: string): string {
  if (groupSlug === "hoa-tuoi")
    return "Đặt hoa nơi thoáng mát, tránh nắng trực tiếp, nguồn nhiệt và gió mạnh. Cấp nước theo hướng dẫn đi kèm; hoa cắm bình nên vệ sinh bình và thay nước định kỳ.";
  if (groupSlug === "trai-cay-tuoi")
    return "Bảo quản theo từng loại trái cây (nhiệt độ phòng hoặc ngăn mát tủ lạnh), rửa sạch trước khi dùng, tránh để nơi nhiệt độ cao.";
  if (groupSlug === "cay-xanh-phong-thuy")
    return "Đặt cây nơi có ánh sáng tự nhiên gián tiếp, tránh nắng gắt. Tưới khi mặt đất khô; shop hướng dẫn cách chăm theo từng loại cây khi giao.";
  return "Bảo quản nơi khô ráo, sạch sẽ, tránh ánh nắng, độ ẩm cao và va đập. Sản phẩm có hạn sử dụng vui lòng theo nhãn hoặc hướng dẫn đi kèm.";
}
