import { byOccasion, OCCASIONS } from "@/lib/catalog";
import { CategoryGroup } from "./CategoryTree";
import { OtherGroups } from "./CatalogLayout";

/** Cột trái của trang quà theo dịp: danh sách các dịp (xổ xuống được) + danh mục khác. */
export function OccasionAside({ active }: { active?: string }) {
  const nodes = OCCASIONS.map((o) => ({
    key: o.slug,
    name: o.name,
    href: `/dip/${o.slug}`,
    count: byOccasion(o.slug).length,
    active: o.slug === active,
    open: false,
  }));
  return (
    <>
      <CategoryGroup name="Quà theo dịp" href="/dip" nodes={nodes} />
      <OtherGroups />
    </>
  );
}

/** Ảnh nền banner: ảnh đầu tiên của một sản phẩm thuộc dịp. */
export function occasionCover(slug: string) {
  return byOccasion(slug).find((p) => p.images.length)?.images[0] ?? null;
}
