"use client";

import { useMemo, useState } from "react";
import type { Occasion, ProductSummary } from "@/lib/types";
import { ProductTile } from "./ProductCard";

const PAGE = 24;
type Sort = "default" | "price-asc" | "price-desc" | "name";

/** Lọc theo dịp, hàng Việt và sắp xếp ngay trên trình duyệt (danh sách đã được tải sẵn). */
export function CategoryBrowser({
  products,
  occasions,
  showVietnamToggle,
}: {
  products: ProductSummary[];
  occasions: Occasion[];
  showVietnamToggle: boolean;
}) {
  const [occ, setOcc] = useState<string | null>(null);
  const [vnOnly, setVnOnly] = useState(false);
  const [sort, setSort] = useState<Sort>("default");
  const [limit, setLimit] = useState(PAGE);

  const available = useMemo(
    () => occasions.filter((o) => products.some((p) => p.occasions.includes(o.slug))),
    [occasions, products],
  );

  const list = useMemo(() => {
    let out = products.filter((p) => (!occ || p.occasions.includes(occ)) && (!vnOnly || p.vietnam));
    const price = (p: ProductSummary, dir: 1 | -1) => (p.price == null ? Infinity : p.price * dir);
    if (sort === "price-asc") out = [...out].sort((a, b) => price(a, 1) - price(b, 1));
    if (sort === "price-desc") out = [...out].sort((a, b) => price(a, -1) - price(b, -1));
    if (sort === "name") out = [...out].sort((a, b) => a.name.localeCompare(b.name, "vi"));
    return out;
  }, [products, occ, vnOnly, sort]);

  const chip = (active: boolean) =>
    `shrink-0 rounded-full border px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition ${
      active ? "border-clay bg-clay text-white" : "border-line bg-white text-earth-dark hover:border-clay hover:text-clay"
    }`;

  return (
    <div>
      <div className="mb-4 flex flex-col gap-3 rounded-xl border border-line bg-white p-3 lg:flex-row lg:items-center">
        {available.length > 0 && (
          // Điện thoại: một hàng cuộn ngang (ẩn thanh cuộn); máy tính: xuống dòng như cũ
          <div className="no-scrollbar -mx-3 flex min-w-0 flex-1 items-center gap-2 overflow-x-auto px-3 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
            <span className="mr-1 shrink-0 text-sm font-semibold whitespace-nowrap text-muted">Theo dịp:</span>
            <button type="button" className={chip(occ === null)} onClick={() => { setOcc(null); setLimit(PAGE); }}>
              Tất cả
            </button>
            {available.map((o) => (
              <button
                key={o.slug}
                type="button"
                className={chip(occ === o.slug)}
                onClick={() => { setOcc(occ === o.slug ? null : o.slug); setLimit(PAGE); }}
                aria-pressed={occ === o.slug}
              >
                {o.name}
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-3 lg:ml-auto">
          {showVietnamToggle && (
            <label className="flex cursor-pointer items-center gap-2 text-sm text-earth-dark">
              <input type="checkbox" checked={vnOnly} onChange={(e) => setVnOnly(e.target.checked)} className="size-4 accent-clay" />
              Chỉ hàng Việt
            </label>
          )}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="rounded-md border border-line bg-white px-3 py-1.5 text-sm outline-none focus:border-clay"
            aria-label="Sắp xếp"
          >
            <option value="default">Nổi bật</option>
            <option value="price-asc">Giá tăng dần</option>
            <option value="price-desc">Giá giảm dần</option>
            <option value="name">Tên A → Z</option>
          </select>
        </div>
      </div>

      <p className="mb-3 text-sm text-muted">{list.length} sản phẩm</p>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
        {list.slice(0, limit).map((p, i) => (
          <ProductTile key={p.id} p={p} eager={i < 4} />
        ))}
      </div>

      {list.length > limit && (
        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={() => setLimit((l) => l + PAGE)}
            className="rounded-full border-2 border-clay px-6 py-2 font-semibold text-clay hover:bg-clay hover:text-white"
          >
            Xem thêm {Math.min(PAGE, list.length - limit)} sản phẩm
          </button>
        </div>
      )}
    </div>
  );
}
