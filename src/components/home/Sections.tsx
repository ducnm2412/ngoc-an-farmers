import Image from "next/image";
import Link from "next/link";
import type { ProductSummary } from "@/lib/types";
import { ProductGrid, ProductTile } from "@/components/product/ProductCard";
import { ChevronRight } from "@/components/icons";

/** Khối bộ sưu tập: tiêu đề + thẻ màu có ảnh bên trái + một hàng 4 thẻ sản phẩm cao bên phải. */
export function CollectionSection({
  title,
  slogan,
  href,
  cover,
  color,
  products,
}: {
  title: string;
  slogan: string;
  href: string;
  cover: string;
  color: string;
  products: ProductSummary[];
}) {
  return (
    <section>
      <h2 className="mb-4 font-display text-3xl text-earth-dark md:text-4xl">{title}</h2>
      <div className="grid gap-2 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:grid-cols-[minmax(0,1.3fr)_minmax(0,4fr)]">
        {/* Thẻ màu: chữ phía trên, ảnh tràn phần dưới — cao bằng hàng thẻ sản phẩm */}
        <div className="@container flex flex-col overflow-hidden rounded-2xl text-white" style={{ background: color }}>
          <div className="px-6 pt-6 pb-4">
            <p className="overflow-hidden font-display text-[clamp(1rem,7cqw,1.75rem)] leading-tight text-ellipsis whitespace-nowrap">{title}</p>
            <p className="mt-1 overflow-hidden text-sm text-ellipsis whitespace-nowrap text-cream/90">{slogan}</p>
            <Link
              href={href}
              className="mt-4 inline-flex items-center gap-1 rounded-full bg-cream px-5 py-2 text-sm font-semibold text-earth-dark transition hover:bg-white"
            >
              Xem tất cả <ChevronRight className="size-4" />
            </Link>
          </div>
          {/* Ảnh đã xóa nền (PNG trong suốt) — hiện trọn, không cắt, nằm trên nền màu */}
          <div className="relative mx-4 mb-4 min-h-56 flex-1 md:min-h-40">
            <Image
              src={cover}
              alt=""
              fill
              quality={90}
              sizes="(min-width: 1280px) 320px, (min-width: 768px) 33vw, 100vw"
              className="object-contain object-center"
            />
          </div>
        </div>

        {/* Một hàng 4 thẻ sản phẩm, ảnh dọc 3:4 cho thẻ cao hơn */}
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductTile key={p.id} p={p} tall />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Khối lưới thẻ sản phẩm rời: tiêu đề lớn + mô tả bên trái, "Xem tất cả" bên phải, 5 thẻ mỗi hàng. */
export function TileGridSection({
  title,
  subtitle,
  href,
  products,
}: {
  title: string;
  subtitle?: string;
  href: string;
  products: ProductSummary[];
}) {
  return (
    <section>
      <div className="mb-5 flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 className="font-display text-3xl text-earth-dark md:text-4xl">{title}</h2>
          {subtitle && <p className="mt-1.5 text-[15px] text-muted">{subtitle}</p>}
        </div>
        <Link href={href} className="flex shrink-0 items-center gap-1 text-[15px] font-semibold text-earth-dark hover:text-clay">
          Xem tất cả <ChevronRight className="size-4" />
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {products.map((p) => (
          <ProductTile key={p.id} p={p} />
        ))}
      </div>
    </section>
  );
}

/** Khối lưới sản phẩm có tiêu đề + "Xem tất cả". */
export function GridSection({
  title,
  subtitle,
  href,
  products,
}: {
  title: string;
  subtitle?: string;
  href: string;
  products: ProductSummary[];
}) {
  return (
    <section>
      <SectionHeading title={title} subtitle={subtitle} href={href} />
      <ProductGrid products={products} />
    </section>
  );
}

export function SectionHeading({ title, subtitle, href }: { title: string; subtitle?: string; href?: string }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        <h2 className="font-display text-2xl text-earth-dark">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted">{subtitle}</p>}
      </div>
      {href && (
        <Link href={href} className="flex shrink-0 items-center gap-0.5 text-sm font-semibold text-clay hover:text-clay-dark">
          Xem tất cả <ChevronRight className="size-4" />
        </Link>
      )}
    </div>
  );
}
