"use client";

import Link from "next/link";
import { useState } from "react";
import { useCart } from "./CartProvider";
import { CartIcon, CheckIcon } from "@/components/icons";
import type { CartItem } from "@/lib/types";

export function CartButton() {
  const { count, ready } = useCart();
  return (
    <Link
      href="/gio-hang"
      className="group flex items-center gap-2 rounded-full px-2 py-1 text-earth-dark hover:text-clay"
      aria-label={`Giỏ hàng, ${count} sản phẩm`}
    >
      <span className="relative">
        <CartIcon className="size-7" />
        <span className="absolute -top-1.5 -right-2 grid min-w-5 place-items-center rounded-full bg-ember px-1 text-[11px] leading-5 font-semibold text-white">
          {ready ? count : 0}
        </span>
      </span>
      <span className="hidden text-sm font-semibold lg:inline">Giỏ hàng</span>
    </Link>
  );
}

type Item = Omit<CartItem, "qty">;

/** Nút nhỏ trên thẻ sản phẩm. */
export function AddToCartButton({ item }: { item: Item }) {
  const { add } = useCart();
  const [done, setDone] = useState(false);
  const onClick = () => {
    add(item);
    setDone(true);
    setTimeout(() => setDone(false), 1400);
  };
  return (
    <button
      type="button"
      onClick={onClick}
      className="group/cart flex w-full items-center justify-center gap-1.5 rounded-lg border border-ember/45 bg-white py-2 text-[13px] font-semibold text-earth-dark transition hover:border-ember hover:bg-ember hover:text-white"
    >
      {done ? <CheckIcon className="size-4" /> : <CartIcon className="size-4 text-ember group-hover/cart:text-white" />}
      {done ? "Đã thêm" : "Thêm vào giỏ"}
    </button>
  );
}

/** Khối chọn số lượng + đặt hàng ở trang chi tiết. */
export function AddToCartPanel({ item }: { item: Item }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);
  return (
    <div className="flex flex-wrap items-stretch gap-3">
      <div className="flex items-center rounded-lg border border-line bg-white">
        <button
          type="button"
          className="px-3.5 py-2 text-lg text-earth hover:text-clay"
          onClick={() => setQty((q) => Math.max(1, q - 1))}
          aria-label="Giảm số lượng"
        >
          −
        </button>
        <input
          aria-label="Số lượng"
          inputMode="numeric"
          className="w-12 border-x border-line py-2 text-center font-semibold outline-none"
          value={qty}
          onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value.replace(/\D/g, "")) || 1)))}
        />
        <button
          type="button"
          className="px-3.5 py-2 text-lg text-earth hover:text-clay"
          onClick={() => setQty((q) => Math.min(99, q + 1))}
          aria-label="Tăng số lượng"
        >
          +
        </button>
      </div>
      <button
        type="button"
        onClick={() => add(item, qty)}
        className="flex flex-1 items-center justify-center gap-2 rounded-lg border-2 border-clay px-5 py-2.5 font-semibold text-clay transition hover:bg-clay hover:text-white"
      >
        <CartIcon className="size-5" /> Thêm vào giỏ
      </button>
      <Link
        href="/gio-hang"
        onClick={() => add(item, qty)}
        className="flex flex-1 items-center justify-center rounded-lg bg-clay px-5 py-2.5 font-semibold text-white shadow-sm transition hover:bg-clay-dark"
      >
        Đặt hàng ngay
      </Link>
    </div>
  );
}

export function CartToast() {
  const { toast } = useCart();
  if (!toast) return null;
  return (
    <div
      role="status"
      className="animate-rise fixed bottom-6 left-1/2 z-50 flex max-w-[92vw] -translate-x-1/2 items-center gap-3 rounded-full bg-earth-dark px-5 py-3 text-sm text-cream shadow-xl"
    >
      <CheckIcon className="size-4 shrink-0 text-sand" />
      <span className="truncate">{toast}</span>
      <Link href="/gio-hang" className="shrink-0 font-semibold text-sand underline-offset-2 hover:underline">
        Xem giỏ
      </Link>
    </div>
  );
}
