import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { countIn, GROUPS, subHref } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { ChevronRight, ZaloIcon } from "@/components/icons";

/** Khung chung cho trang danh mục và trang quà theo dịp: banner, cột trái dính, danh sách sản phẩm. */
export function CatalogShell({
  banner,
  aside,
  children,
}: {
  banner: { eyebrow: string; title: string; slogan: string; note?: string; cover: string | null };
  aside: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <header className="relative mt-4 overflow-hidden rounded-2xl bg-earth text-cream">
        {banner.cover && <Image src={banner.cover} alt="" fill sizes="100vw" className="object-cover opacity-25" />}
        <div className="absolute inset-0 bg-gradient-to-r from-earth-dark via-earth/90 to-transparent" />
        <div className="relative px-6 py-8 md:px-10">
          <p className="text-xs font-semibold tracking-[0.2em] text-sand-soft uppercase">{banner.eyebrow}</p>
          <h1 className="mt-2 font-display text-3xl md:text-4xl">{banner.title}</h1>
          <p className="mt-2 max-w-xl font-display text-cream/90 italic">“{banner.slogan}”</p>
          {banner.note && <p className="mt-1 text-sm text-cream/80">{banner.note}</p>}
        </div>
      </header>

      <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[250px_minmax(0,1fr)]">
        <aside className="no-scrollbar h-fit rounded-xl border border-line bg-white p-4 lg:sticky lg:top-40 lg:max-h-[calc(100vh-11rem)] lg:overflow-y-auto lg:overscroll-contain">
          {aside}
        </aside>
        <section className="min-w-0">{children}</section>
      </div>
    </>
  );
}

/** Danh mục khác: thẻ có ảnh nhỏ + số sản phẩm, nền kem để nổi bật. */
export function OtherGroups({ exclude }: { exclude?: string }) {
  return (
    <div className="mt-5 rounded-xl bg-cream p-3">
      <p className="flex items-center gap-2 px-1 text-xs font-bold tracking-[0.15em] text-clay uppercase">
        <span className="h-3.5 w-1 rounded-full bg-clay" />
        Danh mục khác
      </p>
      <ul className="mt-2.5 space-y-1.5">
        {GROUPS.filter((g) => g.slug !== exclude).map((g) => (
          <li key={g.slug}>
            <Link
              href={subHref(g.slug, [])}
              title={g.name}
              className="group flex items-center gap-2.5 rounded-lg border border-transparent bg-white p-1.5 pr-1.5 transition hover:border-clay/40"
            >
              <span className="relative size-10 shrink-0 overflow-hidden rounded-md bg-cream">
                <Image src={g.cover} alt="" fill sizes="40px" className="object-cover transition duration-300 group-hover:scale-110" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[13.5px] leading-snug font-semibold text-earth-dark group-hover:text-clay">{g.name}</span>
                <span className="mt-0.5 block text-[11.5px] text-muted">{countIn(g.slug, [])} sản phẩm</span>
              </span>
              <ChevronRight className="size-3.5 shrink-0 text-clay/60 transition group-hover:translate-x-0.5 group-hover:text-clay" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Ô báo chưa có mẫu: mời nhắn Zalo hoặc quay về trang tổng. */
export function EmptyState({ title, back }: { title: string; back: { href: string; label: string } }) {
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
        <Link href={back.href} className="rounded-full border-2 border-clay px-5 py-2 font-semibold text-clay hover:bg-clay hover:text-white">
          {back.label}
        </Link>
      </div>
    </div>
  );
}
