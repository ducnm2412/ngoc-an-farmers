import type { Metadata } from "next";
import { Suspense } from "react";
import { CartView } from "@/components/cart/CartView";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = { title: "Giỏ hàng & đặt hàng" };

export default function CartPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb items={[{ label: "Giỏ hàng" }]} />
      <div className="mt-5">
        {/* CartView đọc ngày hiện tại để giới hạn ngày giao — render ở trình duyệt */}
        <Suspense fallback={<p className="py-20 text-center text-muted">Đang tải giỏ hàng…</p>}>
          <CartView />
        </Suspense>
      </div>
    </div>
  );
}
