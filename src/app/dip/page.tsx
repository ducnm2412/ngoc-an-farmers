import type { Metadata } from "next";
import { OCCASIONS, PRODUCTS, toSummary } from "@/lib/catalog";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { CategoryBrowser } from "@/components/product/CategoryBrowser";
import { CatalogShell } from "@/components/product/CatalogLayout";
import { OccasionAside, occasionCover } from "@/components/product/OccasionAside";

export const metadata: Metadata = {
  title: "Quà theo dịp",
  description: "Chọn hoa, trái cây, giỏ quà theo từng dịp: sinh nhật, 20/11, 8/3, khai trương, cúng lễ…",
};

export default function OccasionsPage() {
  // Mọi sản phẩm có gắn ít nhất một dịp; lọc từng dịp bằng thanh "Theo dịp"
  const products = PRODUCTS.filter((p) => p.occasions.length > 0).map(toSummary);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb items={[{ label: "Quà theo dịp" }]} />
      <CatalogShell
        banner={{
          eyebrow: "Hoa · Trái cây · Giỏ quà",
          title: "Quà theo dịp",
          slogan: "Chọn nhanh hoa, trái cây và giỏ quà phù hợp cho từng dịp",
          note: "Cần mẫu riêng, nhắn Zalo để shop tư vấn.",
          cover: occasionCover("sinh-nhat"),
        }}
        aside={<OccasionAside />}
      >
        <CategoryBrowser products={products} occasions={OCCASIONS} showVietnamToggle={false} />
      </CatalogShell>
    </div>
  );
}
