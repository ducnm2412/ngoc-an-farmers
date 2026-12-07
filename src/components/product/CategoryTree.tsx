"use client";

import Link from "next/link";
import { useState } from "react";
import { ChevronDown } from "@/components/icons";

export type TreeNode = {
  key: string;
  name: string;
  href: string;
  count: number;
  active: boolean; // đúng mục đang xem
  open: boolean; // nằm trên đường dẫn đang xem → mở sẵn
  children?: TreeNode[];
};

/** Cây danh mục ở cột trái: mục có danh mục con thì bấm mũi tên để mở/đóng. */
export function CategoryTree({ nodes, nested = false }: { nodes: TreeNode[]; nested?: boolean }) {
  return (
    <ul className={nested ? "mt-0.5 ml-3 border-l border-line pl-2" : "mt-3 space-y-0.5"}>
      {nodes.map((n) => (
        <TreeItem key={n.key} n={n} />
      ))}
    </ul>
  );
}

function TreeItem({ n }: { n: TreeNode }) {
  const [open, setOpen] = useState(n.open);
  // Chuyển sang mục con khác (vd. qua breadcrumb) thì tự mở nhánh chứa nó
  const [wasOnPath, setWasOnPath] = useState(n.open);
  if (n.open !== wasOnPath) {
    setWasOnPath(n.open);
    if (n.open) setOpen(true);
  }
  const hasKids = !!n.children?.length;

  return (
    <li>
      <div className={`flex items-center rounded-md ${n.active ? "bg-cream" : ""}`}>
        <Link
          href={n.href}
          className={`flex min-w-0 flex-1 items-center justify-between gap-2 py-1.5 pl-2 text-[14px] ${hasKids ? "pr-1" : "pr-2"} ${
            n.active ? "font-semibold text-clay" : "text-ink hover:text-clay"
          }`}
        >
          <span>{n.name}</span>
          <span className="text-xs font-normal text-muted">{n.count}</span>
        </Link>
        {hasKids && (
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="grid size-7 shrink-0 place-items-center rounded-md text-muted transition hover:bg-cream hover:text-clay"
            aria-expanded={open}
            aria-label={`${open ? "Thu gọn" : "Mở"} ${n.name}`}
          >
            <ChevronDown className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
      {hasKids && (
        <div className={`grid transition-[grid-template-rows] duration-200 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
          <div className="overflow-hidden" inert={!open}>
            <CategoryTree nodes={n.children!} nested />
          </div>
        </div>
      )}
    </li>
  );
}

/** Tiêu đề nhóm ở cột trái kèm mũi tên xổ xuống để mở/thu gọn toàn bộ danh mục con. */
export function CategoryGroup({ name, href, nodes }: { name: string; href: string; nodes: TreeNode[] }) {
  const [open, setOpen] = useState(true);
  return (
    <div>
      <div className="flex items-center gap-2">
        <h2 className="min-w-0 flex-1 font-display text-lg text-earth-dark">
          <Link href={href} className="hover:text-clay">
            {name}
          </Link>
        </h2>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="grid size-8 shrink-0 place-items-center rounded-full bg-cream text-clay transition hover:bg-clay hover:text-white"
          aria-expanded={open}
          aria-label={`${open ? "Thu gọn" : "Mở"} danh mục ${name}`}
        >
          <ChevronDown className={`size-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
        </button>
      </div>
      <div className={`grid transition-[grid-template-rows] duration-200 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <div className="overflow-hidden" inert={!open}>
          <CategoryTree nodes={nodes} />
        </div>
      </div>
    </div>
  );
}
