import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  careGuide,
  findSub,
  getGroup,
  getOccasion,
  getProduct,
  PRODUCTS,
  productsIn,
  subHref,
  toSummary,
} from "@/lib/catalog";
import { formatPrice, savingOf } from "@/lib/format";
import { SITE } from "@/lib/site";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { Gallery } from "@/components/product/Gallery";
import { ProductGrid } from "@/components/product/ProductCard";
import { RecentlyViewed } from "@/components/product/RecentlyViewed";
import { AddToCartPanel } from "@/components/cart/CartWidgets";
import { CameraIcon, LeafIcon, ShieldIcon, TruckIcon, ZaloIcon } from "@/components/icons";

type Params = Promise<{ id: string }>;

// Trang đã được dựng sẵn qua generateStaticParams; cho phép chờ params thay vì hiện khung tạm.
export const instant = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const p = getProduct((await params).id);
  if (!p) return {};
  return { title: p.name, description: p.description || `${p.name} — ${SITE.name}` };
}

export default async function ProductPage({ params }: { params: Params }) {
  const p = getProduct((await params).id);
  if (!p) notFound();
  const group = getGroup(p.group)!;
  const deepest = [...p.subs].sort((a, b) => b.length - a.length)[0];
  const path = deepest ? deepest.split("--") : [];
  const trail = findSub(group, path) ?? [];
  const saving = savingOf(p.price, p.oldPrice);
  // Ưu tiên cùng danh mục con, thiếu thì bổ sung từ cả nhóm cho đủ 6 sản phẩm.
  const related = [...productsIn(group.slug, path), ...productsIn(group.slug, [])]
    .filter((x, i, arr) => x.id !== p.id && x.images.length && arr.findIndex((y) => y.id === x.id) === i)
    .slice(0, 6)
    .map(toSummary);

  const facts = [
    ["Thương hiệu", p.brand],
    ["Xuất xứ", p.origin],
    ["Quy cách", p.packaging],
    ["Kích thước", p.size],
    ["Loại", p.kind],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb
        items={[
          { label: group.name, href: subHref(group.slug, []) },
          ...trail.map((t, i) => ({ label: t.name, href: subHref(group.slug, path.slice(0, i + 1)) })),
          { label: p.name },
        ]}
      />

      <div className="mt-5 grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
        <Gallery images={p.images} name={p.name} />

        <div>
          <div className="flex flex-wrap gap-2">
            {p.vietnam && (group.slug === "trai-cay-tuoi" || group.slug === "thuc-pham-dinh-duong") && (
              <span className="rounded-full bg-earth px-3 py-1 text-xs font-semibold text-cream">Hàng Việt</span>
            )}
            {p.occasions.map((o) => {
              const occ = getOccasion(o);
              return occ ? (
                <Link key={o} href={`/dip/${o}`} className="rounded-full bg-cream px-3 py-1 text-xs font-medium text-earth-dark hover:text-clay">
                  {occ.name}
                </Link>
              ) : null;
            })}
          </div>
          <h1 className="mt-3 font-display text-3xl leading-tight text-earth-dark">{p.name}</h1>

          <div className="mt-4 flex flex-wrap items-baseline gap-3 rounded-xl bg-cream px-5 py-4">
            <span className={`text-3xl font-bold ${p.price == null ? "text-earth" : "text-ember"}`}>{formatPrice(p.price)}</span>
            {saving > 0 && (
              <>
                <span className="text-muted line-through">{formatPrice(p.oldPrice)}</span>
                <span className="rounded bg-ember px-2 py-0.5 text-xs font-semibold text-white">Tiết kiệm {formatPrice(saving)}</span>
              </>
            )}
            {(p.priceNote || p.price == null) && (
              <p className="w-full text-[13px] text-muted">
                {p.priceNote ? `${p.priceNote}. ` : ""}
                {p.price == null && "Giá theo mùa vụ — shop báo giá khi xác nhận đơn qua Zalo."}
              </p>
            )}
          </div>

          {p.description && <p className="mt-5 leading-relaxed text-ink/90">{p.description}</p>}

          {facts.length > 0 && (
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-muted">{k}</dt>
                  <dd className="text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-6">
            <AddToCartPanel item={{ id: p.id, name: p.name, price: p.price, image: p.images[0] ?? null }} />
            <a
              href={SITE.zaloUrl}
              target="_blank"
              rel="noopener"
              className="mt-3 flex items-center justify-center gap-2 rounded-lg bg-[#0068ff] py-2.5 font-semibold text-white hover:opacity-90"
            >
              <ZaloIcon className="size-6" /> Tư vấn & đặt qua Zalo {SITE.phoneDisplay}
            </a>
          </div>

          <ul className="mt-6 grid gap-3 rounded-xl border border-line bg-white p-4 text-sm sm:grid-cols-2">
            <li className="flex gap-2.5"><TruckIcon className="size-5 shrink-0 text-clay" /> Giao hỏa tốc 120–180 phút nội thành (mẫu có sẵn)</li>
            <li className="flex gap-2.5"><CameraIcon className="size-5 shrink-0 text-clay" /> Gửi ảnh thành phẩm qua Zalo trước khi giao</li>
            <li className="flex gap-2.5"><LeafIcon className="size-5 shrink-0 text-clay" /> Miễn phí giao đơn từ 600.000đ trong 5 km</li>
            <li className="flex gap-2.5"><ShieldIcon className="size-5 shrink-0 text-clay" /> Đổi mới hoặc hoàn 100% nếu lỗi khi nhận</li>
          </ul>

          <div className="mt-6 rounded-xl border border-line bg-white p-5">
            <h2 className="font-display text-lg text-earth-dark">Hướng dẫn bảo quản</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{careGuide(group.slug)}</p>
            <p className="mt-3 text-sm text-muted">
              Xem đầy đủ <Link href="/chinh-sach" className="font-semibold text-clay hover:underline">chính sách bán hàng</Link>.
            </p>
          </div>

          {p.attribution && p.attribution.length > 0 && (
            <p className="mt-4 text-xs text-muted">
              Ảnh minh họa:{" "}
              {p.attribution.map((a, i) => (
                <span key={a.file}>
                  {i > 0 && "; "}
                  <a href={a.source} target="_blank" rel="noopener" className="underline">{a.author}</a> ({a.license}, Wikimedia Commons)
                </span>
              ))}
            </p>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-2xl text-earth-dark">Sản phẩm cùng loại</h2>
          <ProductGrid products={related} />
        </section>
      )}

      <RecentlyViewed current={toSummary(p)} />
    </div>
  );
}
