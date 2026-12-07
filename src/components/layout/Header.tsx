import Image from "next/image";
import Link from "next/link";
import { GROUPS, OCCASIONS, subHref } from "@/lib/catalog";
import { SITE } from "@/lib/site";
import { CartButton } from "@/components/cart/CartWidgets";
import { ChevronDown, PhoneIcon, SearchIcon, TruckIcon } from "@/components/icons";
import { MobileMenu } from "./MobileMenu";

const PAGES = [
  { href: "/gioi-thieu", label: "Giới thiệu" },
  { href: "/chinh-sach", label: "Chính sách" },
  { href: "/lien-he", label: "Liên hệ" },
];

const OCCASION_ITEMS = OCCASIONS.map((o) => ({ name: o.name, href: `/dip/${o.slug}` }));

/** Dữ liệu menu rút gọn để truyền xuống client (menu di động). */
const MENU = [
  ...GROUPS.map((g) => ({
    name: g.name,
    href: subHref(g.slug, []),
    subs: g.subs.map((s) => ({ name: s.name, href: subHref(g.slug, [s.slug]) })),
  })),
  { name: "Quà theo dịp", href: "/dip", subs: OCCASION_ITEMS },
];

export function Header() {
  const fruit = GROUPS.find((g) => g.slug === "trai-cay-tuoi")!;
  return (
    <header className="sticky top-0 z-40 shadow-[0_1px_0_rgba(0,0,0,0.04)]">
      {/* Thanh thông báo */}
      <div className="bg-earth-dark text-[13px] text-cream/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5">
          <p className="flex items-center gap-2 truncate">
            <TruckIcon className="size-4 shrink-0 text-sand" />
            <span className="truncate">
              Giao hỏa tốc 120–180 phút nội thành TP.HCM · Miễn phí giao đơn từ 600.000đ trong bán kính 5 km
            </span>
          </p>
          <a href={`tel:${SITE.phoneTel}`} className="hidden shrink-0 items-center gap-1.5 font-semibold sm:flex">
            <PhoneIcon className="size-3.5 text-sand" /> {SITE.phoneDisplay}
          </a>
        </div>
      </div>

      {/* Logo + tìm kiếm + giỏ */}
      <div className="bg-cream">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 md:gap-6">
          <MobileMenu menu={MENU} pages={PAGES} />
          <Link href="/" className="shrink-0" aria-label="Ngọc An Farmers Market — Trang chủ">
            <Image
              src="/logo/logo-ngang.png"
              alt="Ngọc An Farmers Market"
              width={720}
              height={227}
              preload
              className="h-11 w-auto md:h-14"
            />
          </Link>

          <form action="/tim-kiem" className="hidden flex-1 md:flex" role="search">
            <div className="flex w-full overflow-hidden rounded-lg border border-earth/20 bg-white focus-within:border-clay">
              <input
                name="q"
                type="search"
                placeholder="Tìm hoa, trái cây, giỏ quà, mâm cúng…"
                className="min-w-0 flex-1 px-4 py-2.5 text-[15px] outline-none placeholder:text-muted"
                aria-label="Tìm sản phẩm"
              />
              <select
                name="nhom"
                aria-label="Chọn danh mục"
                className="hidden border-l border-line bg-white px-3 text-sm text-ink outline-none lg:block"
                defaultValue=""
              >
                <option value="">Tất cả danh mục</option>
                {GROUPS.map((g) => (
                  <option key={g.slug} value={g.slug}>
                    {g.name}
                  </option>
                ))}
              </select>
              <button type="submit" className="bg-clay px-4 text-white hover:bg-clay-dark" aria-label="Tìm">
                <SearchIcon className="size-5" />
              </button>
            </div>
          </form>

          <div className="ml-auto flex items-center gap-4 md:ml-0">
            <a
              href={SITE.zaloUrl}
              target="_blank"
              rel="noopener"
              className="hidden leading-tight text-earth-dark xl:block"
            >
              <span className="block text-xs text-muted">Đặt nhanh qua Zalo</span>
              <span className="font-semibold">{SITE.phoneDisplay}</span>
            </a>
            <span className="hidden h-9 w-px bg-earth/15 xl:block" />
            <CartButton />
          </div>
        </div>

        {/* Tìm kiếm trên di động */}
        <form action="/tim-kiem" className="px-4 pb-3 md:hidden" role="search">
          <div className="flex overflow-hidden rounded-lg border border-earth/20 bg-white">
            <input
              name="q"
              type="search"
              placeholder="Tìm sản phẩm…"
              className="min-w-0 flex-1 px-3 py-2 outline-none"
              aria-label="Tìm sản phẩm"
            />
            <button type="submit" className="bg-clay px-3 text-white" aria-label="Tìm">
              <SearchIcon className="size-5" />
            </button>
          </div>
        </form>
      </div>

      {/* Thanh menu danh mục */}
      <nav className="hidden border-b border-line bg-white md:block" aria-label="Danh mục sản phẩm">
        <ul className="mx-auto flex max-w-7xl items-stretch px-4 text-[13px] font-semibold tracking-wide whitespace-nowrap text-ink uppercase">
          <li className="group relative">
            <button className="flex h-full items-center gap-1.5 bg-earth px-4 py-3 whitespace-nowrap text-cream">
              Danh mục <ChevronDown className="size-4" />
            </button>
            <div className="invisible absolute top-full left-0 z-50 w-[min(94vw,1240px)] translate-y-1 rounded-b-xl border border-line bg-white p-6 whitespace-normal opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
              <div className="grid grid-cols-3 gap-x-6 gap-y-6 normal-case lg:grid-cols-6">
                {GROUPS.map((g) => (
                  <div key={g.slug}>
                    <Link href={subHref(g.slug, [])} className="block font-display text-base leading-snug text-earth hover:text-clay">
                      {g.name}
                    </Link>
                    <ul className="mt-2 space-y-1.5 text-[13.5px] leading-snug font-normal tracking-normal text-muted">
                      {g.subs.map((s) => (
                        <li key={s.slug}>
                          <Link href={subHref(g.slug, [s.slug])} className="hover:text-clay">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </li>

          <NavDrop label="Hoa tươi" href={subHref("hoa-tuoi", [])} items={GROUPS[0].subs.map((s) => ({ name: s.name, href: subHref("hoa-tuoi", [s.slug]) }))} />
          {fruit.subs.map((s) => (
            <NavDrop
              key={s.slug}
              label={s.slug === "trong-nuoc" ? "Trái cây Việt" : s.slug === "nhap-khau" ? "Nhập khẩu" : s.name}
              href={subHref("trai-cay-tuoi", [s.slug])}
              items={(s.children ?? []).map((c) => ({ name: c.name, href: subHref("trai-cay-tuoi", [s.slug, c.slug]) }))}
              className={s.slug === "nhap-khau" ? "hidden lg:block" : ""}
            />
          ))}
          <NavDrop alignRight className="hidden lg:block" label="Quà theo dịp" href="/dip" items={OCCASION_ITEMS} />
          <NavDrop alignRight className="hidden xl:block" label="Thực phẩm" href={subHref("thuc-pham-dinh-duong", [])} items={GROUPS[2].subs.map((s) => ({ name: s.name, href: subHref("thuc-pham-dinh-duong", [s.slug]) }))} />
          <NavDrop alignRight className="hidden xl:block" label="Cây xanh" href={subHref("cay-xanh-phong-thuy", [])} items={GROUPS[3].subs.map((s) => ({ name: s.name, href: subHref("cay-xanh-phong-thuy", [s.slug]) }))} />
          {PAGES.slice(0, 2).map((p) => (
            <li key={p.href} className="hidden 2xl:block">
              <Link href={p.href} className="flex h-full items-center px-3.5 py-3 hover:text-clay">
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

function NavDrop({
  label,
  href,
  items,
  className = "",
  alignRight = false,
}: {
  label: string;
  href: string;
  items: { name: string; href: string }[];
  className?: string;
  alignRight?: boolean;
}) {
  return (
    <li className={`group relative ${className}`}>
      <Link href={href} className="flex h-full items-center gap-1 px-2.5 py-3 hover:text-clay xl:px-3.5">
        {label}
        {items.length > 0 && <ChevronDown className="size-3.5 opacity-60" />}
      </Link>
      {items.length > 0 && (
        <ul className={`invisible absolute top-full ${alignRight ? "right-0" : "left-0"} z-50 min-w-60 translate-y-1 rounded-b-lg border border-line bg-white py-2 text-[14px] font-normal tracking-normal normal-case opacity-0 shadow-lg transition group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100`}>
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href} className="block px-4 py-1.5 text-ink hover:bg-cream hover:text-clay">
                {i.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
