import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  allSubPaths,
  countIn,
  findSub,
  GROUPS,
  getGroup,
  OCCASIONS,
  productsIn,
  subHref,
  toSummary,
} from "@/lib/catalog";
import { SITE } from "@/lib/site";
import type { Group, SubCategory } from "@/lib/types";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { CategoryBrowser } from "@/components/product/CategoryBrowser";
import { ZaloIcon } from "@/components/icons";

type Params = Promise<{ group: string; sub?: string[] }>;

// Trang đã được dựng sẵn qua generateStaticParams; cho phép chờ params thay vì hiện khung tạm.
export const instant = false;

export function generateStaticParams() {
  return GROUPS.flatMap((g) => [{ group: g.slug, sub: [] as string[] }, ...allSubPaths(g).map((sub) => ({ group: g.slug, sub }))]);
}

async function resolve(params: Params) {
  const { group: slug, sub = [] } = await params;
  const group = getGroup(slug);
  if (!group) return null;
  const trail = findSub(group, sub);
  if (!trail) return null;
  return { group, sub, trail };
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return {};
  const name = r.trail.at(-1)?.name ?? r.group.name;
  return { title: name, description: `${name} — ${r.group.intro}` };
}

export default async function CategoryPage({ params }: { params: Params }) {
  const r = await resolve(params);
  if (!r) notFound();
  const { group, sub, trail } = r;
  const current = trail.at(-1);
  const title = current?.name ?? group.name;
  const products = productsIn(group.slug, sub).map(toSummary);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb
        items={[
          { label: group.name, href: sub.length ? subHref(group.slug, []) : undefined },
          ...trail.map((t, i) => ({
            label: t.name,
            href: i < trail.length - 1 ? subHref(group.slug, sub.slice(0, i + 1)) : undefined,
          })),
        ]}
      />

      {/* Banner nhóm */}
      <header className="relative mt-4 overflow-hidden rounded-2xl bg-earth text-cream">
        <Image src={group.cover} alt="" fill sizes="100vw" className="object-cover opacity-25" />
        <div className="absolute inset-0 bg-gradient-to-r from-earth-dark via-earth/90 to-transparent" />
        <div className="relative px-6 py-8 md:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-sand-soft uppercase">{group.name}</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl">{title}</h1>
          <p className="mt-2 max-w-xl font-display text-cream/90 italic">“{group.slogan}”</p>
          {current?.note && <p className="mt-1 text-sm text-cream/80">{current.note}</p>}
        </div>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[250px_1fr]">
        <aside className="h-fit rounded-xl border border-line bg-white p-4 lg:sticky lg:top-40">
          <h2 className="font-display text-lg text-earth-dark">
            <Link href={subHref(group.slug, [])} className="hover:text-clay">
              {group.name}
            </Link>
          </h2>
          <SubTree group={group} subs={group.subs} prefix={[]} active={sub} />
          <div className="mt-5 border-t border-line pt-4">
            <p className="text-xs font-semibold tracking-wide text-muted uppercase">Danh mục khác</p>
            <ul className="mt-2 space-y-1 text-sm">
              {GROUPS.filter((g) => g.slug !== group.slug).map((g) => (
                <li key={g.slug}>
                  <Link href={subHref(g.slug, [])} className="text-ink hover:text-clay">
                    {g.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        <section>
          {products.length > 0 ? (
            <CategoryBrowser
              products={products}
              occasions={OCCASIONS}
              showVietnamToggle={group.slug === "trai-cay-tuoi" && sub.length === 0}
            />
          ) : (
            <EmptyState title={title} group={group} />
          )}
        </section>
      </div>
    </div>
  );
}

function SubTree({ group, subs, prefix, active }: { group: Group; subs: SubCategory[]; prefix: string[]; active: string[] }) {
  return (
    <ul className={prefix.length ? "mt-1 ml-3 border-l border-line pl-3" : "mt-3 space-y-0.5"}>
      {subs.map((s) => {
        const path = [...prefix, s.slug];
        const isActive = path.join("/") === active.join("/");
        const isOpen = active.slice(0, path.length).join("/") === path.join("/");
        const n = countIn(group.slug, path);
        return (
          <li key={s.slug}>
            <Link
              href={subHref(group.slug, path)}
              className={`flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-[14px] ${
                isActive ? "bg-cream font-semibold text-clay" : "text-ink hover:text-clay"
              }`}
            >
              <span>{s.name}</span>
              <span className="text-xs text-muted">{n}</span>
            </Link>
            {s.children && (isOpen || prefix.length === 0) && (
              <SubTree group={group} subs={s.children} prefix={path} active={active} />
            )}
          </li>
        );
      })}
    </ul>
  );
}

function EmptyState({ title, group }: { title: string; group: Group }) {
  return (
    <div className="rounded-2xl border border-dashed border-clay/40 bg-white px-6 py-12 text-center">
      <Image src="/logo/icon.png" alt="" width={72} height={72} className="mx-auto opacity-90" />
      <h2 className="mt-4 font-display text-2xl text-earth-dark">Mẫu “{title}” đang được cập nhật</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">
        Shop vẫn nhận đặt sản phẩm này. Nhắn Zalo để được tư vấn và gửi ảnh mẫu thực tế trong ngày.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <a href={SITE.zaloUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[#0068ff] px-5 py-2 font-semibold text-white">
          <ZaloIcon className="size-6" /> Nhắn Zalo
        </a>
        <Link href={subHref(group.slug, [])} className="rounded-full border-2 border-clay px-5 py-2 font-semibold text-clay hover:bg-clay hover:text-white">
          Xem {group.name.toLowerCase()}
        </Link>
      </div>
    </div>
  );
}
