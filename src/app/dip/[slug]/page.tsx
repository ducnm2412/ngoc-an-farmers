import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { byOccasion, getOccasion, OCCASIONS, toSummary } from "@/lib/catalog";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { CategoryBrowser } from "@/components/product/CategoryBrowser";
import { CatalogShell, EmptyState } from "@/components/product/CatalogLayout";
import { OccasionAside, occasionCover } from "@/components/product/OccasionAside";

type Params = Promise<{ slug: string }>;

// Trang đã được dựng sẵn qua generateStaticParams; cho phép chờ params thay vì hiện khung tạm.
export const instant = false;

export function generateStaticParams() {
  return OCCASIONS.map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const o = getOccasion((await params).slug);
  return o ? { title: `Quà ${o.name}` } : {};
}

export default async function OccasionPage({ params }: { params: Params }) {
  const occ = getOccasion((await params).slug);
  if (!occ) notFound();
  const products = byOccasion(occ.slug).map(toSummary);
  const title = `Hoa & quà dịp ${occ.name}`;

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb items={[{ label: "Quà theo dịp", href: "/dip" }, { label: occ.name }]} />
      <CatalogShell
        banner={{
          eyebrow: "Quà theo dịp",
          title,
          slogan: `Hoa, trái cây và giỏ quà chọn sẵn cho dịp ${occ.name}`,
          cover: occasionCover(occ.slug),
        }}
        aside={<OccasionAside active={occ.slug} />}
      >
        {products.length > 0 ? (
          <CategoryBrowser products={products} occasions={[]} showVietnamToggle={false} />
        ) : (
          <EmptyState title={occ.name} back={{ href: "/dip", label: "Xem quà theo dịp" }} />
        )}
      </CatalogShell>
    </div>
  );
}
