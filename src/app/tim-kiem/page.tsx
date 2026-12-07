import type { Metadata } from "next";
import { Suspense } from "react";
import { getGroup, search, toSummary } from "@/lib/catalog";
import { ProductGrid } from "@/components/product/ProductCard";

export const metadata: Metadata = { title: "Tìm kiếm" };

type SP = Promise<Record<string, string | string[] | undefined>>;

export default function SearchPage({ searchParams }: { searchParams: SP }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <Suspense fallback={<p className="text-muted">Đang tìm…</p>}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Results({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const q = String(sp.q ?? "").trim();
  const groupSlug = String(sp.nhom ?? "") || undefined;
  const group = groupSlug ? getGroup(groupSlug) : undefined;
  const results = q ? search(q, group?.slug) : [];
  return (
    <>
      <h1 className="font-display text-3xl text-earth-dark">
        {q ? <>Kết quả cho “{q}”</> : "Tìm kiếm sản phẩm"}
      </h1>
      <p className="mt-1 mb-6 text-sm text-muted">
        {q ? `${results.length} sản phẩm${group ? ` trong ${group.name}` : ""}` : "Nhập tên hoa, trái cây, giỏ quà… vào ô tìm kiếm."}
      </p>
      {results.length > 0 ? (
        <ProductGrid products={results.slice(0, 60).map(toSummary)} />
      ) : (
        q && <p className="rounded-xl bg-white p-6 text-muted">Chưa tìm thấy sản phẩm phù hợp. Hãy thử từ khóa khác hoặc nhắn Zalo để shop tư vấn.</p>
      )}
    </>
  );
}
