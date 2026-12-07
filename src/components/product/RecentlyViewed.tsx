"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import type { ProductSummary } from "@/lib/types";
import { ProductGrid } from "./ProductCard";

const KEY = "ngoc-an-viewed-v1";
const EVENT = "ngoc-an-viewed-change";
const MAX = 12;

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}
const getSnapshot = () => localStorage.getItem(KEY) ?? "[]";
const getServerSnapshot = () => "[]";

function parse(raw: string): ProductSummary[] {
  try {
    const v = JSON.parse(raw);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
}

function save(list: ProductSummary[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* bộ nhớ trình duyệt đầy hoặc bị chặn — bỏ qua */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** Ghi nhận sản phẩm đang xem và hiển thị các sản phẩm đã xem trước đó (lưu trên trình duyệt). */
export function RecentlyViewed({ current }: { current: ProductSummary }) {
  const raw = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const viewed = useMemo(() => parse(raw), [raw]);

  useEffect(() => {
    const list = parse(getSnapshot()).filter((p) => p.id !== current.id);
    save([current, ...list].slice(0, MAX));
  }, [current]);

  const shown = viewed.filter((p) => p.id !== current.id).slice(0, 6);
  if (shown.length === 0) return null;

  return (
    <section className="mt-12">
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 className="font-display text-2xl text-earth-dark">Sản phẩm bạn đã xem</h2>
        <button
          type="button"
          onClick={() => save(viewed.filter((p) => p.id === current.id))}
          className="text-sm text-muted hover:text-clay"
        >
          Xóa lịch sử
        </button>
      </div>
      <ProductGrid products={shown} />
    </section>
  );
}
