import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { allSubPaths, countIn, findSub, GROUPS, getGroup, OCCASIONS, productsIn, subHref, toSummary } from "@/lib/catalog";
import type { Group, SubCategory } from "@/lib/types";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { CategoryBrowser } from "@/components/product/CategoryBrowser";
import { CategoryGroup, type TreeNode } from "@/components/product/CategoryTree";
import { CatalogShell, EmptyState, OtherGroups } from "@/components/product/CatalogLayout";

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

      <CatalogShell
        banner={{ eyebrow: group.name, title, slogan: group.slogan, note: current?.note, cover: group.cover }}
        aside={
          <>
            <CategoryGroup name={group.name} href={subHref(group.slug, [])} nodes={buildTree(group, group.subs, [], sub)} />
            <OtherGroups exclude={group.slug} />
          </>
        }
      >
        {products.length > 0 ? (
          <CategoryBrowser
            products={products}
            occasions={OCCASIONS}
            showVietnamToggle={group.slug === "trai-cay-tuoi" && sub.length === 0}
          />
        ) : (
          <EmptyState title={title} back={{ href: subHref(group.slug, []), label: `Xem ${group.name.toLowerCase()}` }} />
        )}
      </CatalogShell>
    </div>
  );
}

/** Dựng dữ liệu cây (tên, đường dẫn, số sản phẩm, trạng thái mở) để cột trái hiển thị dạng xổ xuống. */
function buildTree(group: Group, subs: SubCategory[], prefix: string[], active: string[]): TreeNode[] {
  return subs.map((s) => {
    const path = [...prefix, s.slug];
    const key = path.join("/");
    return {
      key,
      name: s.name,
      href: subHref(group.slug, path),
      count: countIn(group.slug, path),
      active: key === active.join("/"),
      open: active.slice(0, path.length).join("/") === key,
      children: s.children ? buildTree(group, s.children, path, active) : undefined,
    };
  });
}
