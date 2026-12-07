export type Attribution = {
  file: string;
  author: string;
  license: string;
  source: string;
};

export type Product = {
  id: string;
  name: string;
  price: number | null;
  oldPrice: number | null;
  images: string[];
  group: string;
  /** Khóa nhóm con. Trái cây có 2 cấp: "trong-nuoc" và "trong-nuoc--xoai". */
  subs: string[];
  occasions: string[];
  description: string;
  vietnam: boolean;
  kind?: string | null;
  brand?: string | null;
  origin?: string | null;
  packaging?: string | null;
  size?: string | null;
  priceNote?: string | null;
  /** Nhãn OCOP chỉ bật cho sản phẩm đã đạt OCOP thật (chưa có sản phẩm nào được xác nhận). */
  ocop?: boolean;
  attribution?: Attribution[];
};

/** Bản rút gọn gửi xuống client (thẻ sản phẩm, bộ lọc). */
export type ProductSummary = Pick<
  Product,
  "id" | "name" | "price" | "oldPrice" | "group" | "subs" | "occasions" | "vietnam" | "ocop"
> & { image: string | null };

export type SubCategory = {
  slug: string;
  name: string;
  note?: string;
  children?: SubCategory[];
};

export type Group = {
  slug: string;
  name: string;
  short: string;
  slogan: string;
  intro: string;
  cover: string;
  subs: SubCategory[];
};

export type Occasion = { slug: string; name: string };

export type CartItem = {
  id: string;
  name: string;
  price: number | null;
  image: string | null;
  qty: number;
};
