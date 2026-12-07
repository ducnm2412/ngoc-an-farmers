import Image from "next/image";
import Link from "next/link";
import { formatPrice, savingOf } from "@/lib/format";
import type { ProductSummary } from "@/lib/types";
import { AddToCartButton } from "@/components/cart/CartWidgets";

/** Ô ảnh thay thế khi sản phẩm chưa có ảnh. */
export function NoImage({ label = "Ảnh đang cập nhật" }: { label?: string }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-cream p-4 text-center">
      <Image src="/logo/icon.png" alt="" width={64} height={64} className="size-14 opacity-80" />
      <span className="text-xs text-muted">{label}</span>
    </div>
  );
}

const SHOW_VN_BADGE = new Set(["trai-cay-tuoi", "thuc-pham-dinh-duong"]);

export function ProductCard({ p, eager = false }: { p: ProductSummary; eager?: boolean }) {
  const saving = savingOf(p.price, p.oldPrice);
  const href = `/san-pham/${p.id}`;
  return (
    <article className="group flex h-full flex-col bg-white ring-1 ring-line">
      <Link href={href} className="relative block aspect-square overflow-hidden bg-white">
        {p.image ? (
          <Image
            src={p.image}
            alt={p.name}
            fill
            loading={eager ? "eager" : "lazy"}
            sizes="(min-width: 1280px) 220px, (min-width: 768px) 25vw, 50vw"
            className="object-contain p-2 transition duration-500 group-hover:scale-105"
          />
        ) : (
          <NoImage />
        )}
        <div className="absolute top-2 left-2 flex flex-col items-start gap-1">
          {saving > 0 && (
            <span className="rounded bg-ember px-1.5 py-0.5 text-[11px] font-semibold text-white">
              Tiết kiệm {formatPrice(saving)}
            </span>
          )}
          {p.vietnam && SHOW_VN_BADGE.has(p.group) && (
            <span className="rounded bg-earth/90 px-1.5 py-0.5 text-[11px] font-semibold text-cream">Hàng Việt</span>
          )}
        </div>
        {p.ocop && (
          <span className="absolute top-2 right-2 rounded-full bg-sand px-2 py-1 text-[10px] font-bold text-white">
            OCOP
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-3">
        <h3 className="line-clamp-2 min-h-[2.6em] text-[14px] leading-snug font-semibold text-ink">
          <Link href={href} className="hover:text-clay">
            {p.name}
          </Link>
        </h3>
        <p className="mt-auto flex flex-wrap items-baseline gap-x-2">
          <span className={`text-[17px] font-bold ${p.price == null ? "text-earth" : "text-ember"}`}>
            {formatPrice(p.price)}
          </span>
          {saving > 0 && <span className="text-[13px] text-muted line-through">{formatPrice(p.oldPrice)}</span>}
        </p>
        <AddToCartButton item={{ id: p.id, name: p.name, price: p.price, image: p.image }} />
      </div>
    </article>
  );
}

/** Thẻ sản phẩm rời, bo góc — dùng trong khối bộ sưu tập ở trang chủ. */
/** tall: ảnh dọc 3:4 cho thẻ cao hơn, dùng cho khối một hàng ở trang chủ. */
export function ProductTile({ p, tall = false }: { p: ProductSummary; tall?: boolean }) {
  const saving = savingOf(p.price, p.oldPrice);
  const href = `/san-pham/${p.id}`;
  return (
    <article className="group flex h-full flex-col rounded-2xl border border-line bg-white p-3 transition hover:border-clay/40">
      <Link href={href} className={`relative block overflow-hidden rounded-xl bg-paper ${tall ? "aspect-[3/4]" : "aspect-square"}`}>
        {p.image ? (
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(min-width: 1280px) 220px, (min-width: 1024px) 18vw, (min-width: 768px) 30vw, 45vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <NoImage />
        )}
        <div className="absolute top-2 left-2 flex flex-col items-start gap-1">
          {saving > 0 && (
            <span className="rounded-md bg-ember px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
              Tiết kiệm {formatPrice(saving)}
            </span>
          )}
          {p.vietnam && SHOW_VN_BADGE.has(p.group) && (
            <span className="rounded-md bg-[#3f6b35] px-2 py-0.5 text-[11px] font-semibold tracking-wide text-white uppercase">
              Hàng Việt
            </span>
          )}
        </div>
        {p.ocop && (
          <span className="absolute top-2 right-2 rounded-full bg-sand px-2 py-1 text-[10px] font-bold text-white">OCOP</span>
        )}
      </Link>
      <h3 className={`mt-3 line-clamp-2 min-h-[2.7em] px-1 text-[15px] leading-snug font-semibold text-ink`}>
        <Link href={href} className="hover:text-clay">
          {p.name}
        </Link>
      </h3>
      {/* Giá (màu cam) + giá cũ gạch ngang, nút "Thêm vào giỏ" viền cam rộng hết thẻ */}
      <div className="mt-auto flex flex-col gap-2.5 px-1 pt-2">
        <p className="flex min-w-0 flex-wrap items-baseline gap-x-2">
          <span className={`text-base font-bold whitespace-nowrap xl:text-[17px] ${p.price == null ? "text-earth" : "text-ember"}`}>
            {formatPrice(p.price)}
          </span>
          {saving > 0 && <span className="text-[13px] text-muted line-through">{formatPrice(p.oldPrice)}</span>}
        </p>
        <AddToCartButton item={{ id: p.id, name: p.name, price: p.price, image: p.image }} />
      </div>
    </article>
  );
}

/** Lưới thẻ sản phẩm có đường kẻ như vitaminhouse. */
export function ProductGrid({ products, cols = 6 }: { products: ProductSummary[]; cols?: 4 | 5 | 6 }) {
  const colCls =
    cols === 4
      ? "grid-cols-2 md:grid-cols-4"
      : cols === 5
        ? "grid-cols-2 md:grid-cols-3 lg:grid-cols-5"
        : "grid-cols-2 md:grid-cols-4 xl:grid-cols-6";
  return (
    <div className={`grid gap-px p-px ${colCls}`}>
      {products.map((p) => (
        <ProductCard key={p.id} p={p} />
      ))}
    </div>
  );
}
