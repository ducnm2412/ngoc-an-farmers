"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, CloseIcon, MenuIcon } from "@/components/icons";

type Menu = { name: string; href: string; subs: { name: string; href: string }[] }[];

export function MobileMenu({ menu, pages }: { menu: Menu; pages: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const pathname = usePathname();

  // Đóng menu khi chuyển trang
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- đồng bộ với điều hướng
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="-ml-1 p-1 text-earth-dark md:hidden"
        onClick={() => setOpen(true)}
        aria-label="Mở menu"
      >
        <MenuIcon className="size-7" />
      </button>
      {open && (
        <div className="fixed inset-0 z-50 md:hidden" role="dialog" aria-modal="true" aria-label="Menu">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <nav className="absolute inset-y-0 left-0 flex w-[86vw] max-w-sm flex-col overflow-y-auto bg-white shadow-2xl">
            <div className="flex items-center justify-between bg-earth px-4 py-3 text-cream">
              <span className="font-display text-lg">Danh mục</span>
              <button type="button" onClick={() => setOpen(false)} aria-label="Đóng menu">
                <CloseIcon className="size-6" />
              </button>
            </div>
            <ul className="divide-y divide-line">
              {menu.map((g) => (
                <li key={g.href}>
                  <div className="flex items-center">
                    <Link href={g.href} className="flex-1 px-4 py-3 font-semibold text-ink">
                      {g.name}
                    </Link>
                    <button
                      type="button"
                      className="px-4 py-3 text-muted"
                      onClick={() => setExpanded((e) => (e === g.href ? null : g.href))}
                      aria-expanded={expanded === g.href}
                      aria-label={`Mở nhóm ${g.name}`}
                    >
                      <ChevronDown className={`size-5 transition ${expanded === g.href ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                  {expanded === g.href && (
                    <ul className="bg-paper pb-2">
                      {g.subs.map((s) => (
                        <li key={s.href}>
                          <Link href={s.href} className="block px-7 py-2 text-[15px] text-muted">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
              {pages.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="block px-4 py-3 text-ink">
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </>
  );
}
