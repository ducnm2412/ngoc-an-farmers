"use client";

import { useState } from "react";
import { SITE } from "@/lib/site";
import { ZaloIcon } from "@/components/icons";

/** Form yêu cầu báo giá doanh nghiệp (F11): soạn nội dung để gửi shop qua Zalo. */
export function B2BForm() {
  const [text, setText] = useState<string | null>(null);
  const input = "w-full rounded-lg border border-line bg-white px-3 py-2 outline-none focus:border-clay";
  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        const d = new FormData(e.currentTarget);
        const v = (k: string) => String(d.get(k) ?? "").trim();
        setText(
          [
            "YÊU CẦU BÁO GIÁ DOANH NGHIỆP — Ngọc An Farmers Market",
            `Công ty: ${v("company")}`,
            `Người liên hệ: ${v("name")} – ${v("phone")}`,
            `Sản phẩm / số lượng: ${v("need")}`,
            `Ngân sách dự kiến: ${v("budget") || "—"}`,
            `Ngày cần giao: ${v("date") || "—"}`,
            `Xuất hóa đơn VAT: ${d.get("vat") ? "Có" : "Không"} · Giao đa điểm: ${d.get("multi") ? "Có" : "Không"}`,
          ].join("\n"),
        );
      }}
    >
      <input name="company" required placeholder="Tên công ty / tổ chức *" className={input} />
      <input name="name" required placeholder="Người liên hệ *" className={input} />
      <input name="phone" required inputMode="tel" placeholder="Số điện thoại / Zalo *" className={input} />
      <input name="budget" placeholder="Ngân sách dự kiến" className={input} />
      <textarea name="need" required rows={3} placeholder="Sản phẩm, số lượng (VD: 50 giỏ quà trái cây Tết) *" className={`${input} sm:col-span-2`} />
      <label className="flex items-center gap-2 text-sm"><input type="date" name="date" className={input} aria-label="Ngày cần giao" /></label>
      <div className="flex flex-wrap items-center gap-4 text-sm">
        <label className="flex items-center gap-2"><input type="checkbox" name="vat" className="accent-clay" /> Xuất hóa đơn VAT</label>
        <label className="flex items-center gap-2"><input type="checkbox" name="multi" className="accent-clay" /> Giao đa điểm</label>
      </div>
      <button type="submit" className="rounded-lg bg-clay py-2.5 font-semibold text-white hover:bg-clay-dark sm:col-span-2">Soạn yêu cầu báo giá</button>
      {text && (
        <div className="rounded-xl bg-paper p-4 sm:col-span-2">
          <pre className="text-[13px] whitespace-pre-wrap">{text}</pre>
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard?.writeText(text).catch(() => {});
              window.open(SITE.zaloUrl, "_blank", "noopener");
            }}
            className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#0068ff] px-5 py-2 text-sm font-semibold text-white"
          >
            <ZaloIcon className="size-6" /> Sao chép & gửi qua Zalo
          </button>
        </div>
      )}
    </form>
  );
}
