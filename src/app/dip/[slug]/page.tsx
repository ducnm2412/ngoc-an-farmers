import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { byOccasion, getOccasion, OCCASIONS, toSummary } from "@/lib/catalog";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { CategoryBrowser } from "@/components/product/CategoryBrowser";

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
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb items={[{ label: "Quà theo dịp", href: "/dip" }, { label: occ.name }]} />
      <h1 className="mt-4 font-display text-3xl text-earth-dark">Hoa & quà dịp {occ.name}</h1>
      <div className="mt-4 mb-6 flex flex-wrap gap-2">
        {OCCASIONS.map((o) => (
          <Link
            key={o.slug}
            href={`/dip/${o.slug}`}
            className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium ${
              o.slug === occ.slug ? "border-clay bg-clay text-white" : "border-line bg-white text-earth-dark hover:border-clay"
            }`}
          >
            {o.name}
          </Link>
        ))}
      </div>
      <CategoryBrowser products={products} occasions={[]} showVietnamToggle={false} />
    </div>
  );
}
