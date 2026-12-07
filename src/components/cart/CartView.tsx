"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import { PAYMENT_METHODS, SITE } from "@/lib/site";
import { CheckIcon, TrashIcon, ZaloIcon } from "@/components/icons";
import { NoImage } from "@/components/product/ProductCard";

const SLOTS = ["08:00 – 10:00", "10:00 – 12:00", "13:00 – 15:00", "15:00 – 17:00", "17:00 – 19:00", "19:00 – 21:00"];

function isoDate(d: Date) {
  const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
  return z.toISOString().slice(0, 10);
}

type Form = {
  buyerName: string;
  buyerPhone: string;
  receiverName: string;
  receiverPhone: string;
  address: string;
  zone: "near" | "far";
  mode: "express" | "scheduled";
  custom: boolean;
  date: string;
  slot: string;
  card: string;
  note: string;
  payment: string;
};

export function CartView() {
  const { items, ready, subtotal, hasContactPrice, setQty, remove, clear } = useCart();
  const [done, setDone] = useState<{ code: string; text: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const [f, setF] = useState<Form>({
    buyerName: "", buyerPhone: "", receiverName: "", receiverPhone: "", address: "",
    zone: "near", mode: "express", custom: false, date: "", slot: SLOTS[1], card: "", note: "",
    payment: PAYMENT_METHODS[0],
  });
  const set = <K extends keyof Form>(k: K, v: Form[K]) => setF((x) => ({ ...x, [k]: v }));

  // F3: mẫu thiết kế riêng / đơn lớn chỉ được chọn giao từ ngày hôm sau
  const needsDeposit = subtotal >= SITE.depositThreshold;
  const mustSchedule = f.custom || needsDeposit;
  const mode = mustSchedule ? "scheduled" : f.mode;
  const minDate = useMemo(() => {
    const d = new Date();
    if (mustSchedule) d.setDate(d.getDate() + 1);
    return isoDate(d);
  }, [mustSchedule]);

  // F4: phí giao
  const shipping =
    f.zone === "far"
      ? "Tính theo biểu phí Grab/Ahamove, shop báo khi xác nhận"
      : subtotal >= SITE.freeShipThreshold
        ? "Miễn phí"
        : `Miễn phí từ ${formatPrice(SITE.freeShipThreshold)} — shop báo phí khi xác nhận`;

  if (!ready) return <p className="py-20 text-center text-muted">Đang tải giỏ hàng…</p>;

  if (done)
    return (
      <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-white p-8 text-center">
        <span className="mx-auto grid size-14 place-items-center rounded-full bg-clay text-white"><CheckIcon className="size-7" /></span>
        <h1 className="mt-4 font-display text-3xl text-earth-dark">Đã ghi nhận yêu cầu đặt hàng</h1>
        <p className="mt-2 text-muted">
          Mã đơn <b className="text-ink">{done.code}</b>. Đơn trên web là <b>yêu cầu đặt</b> — shop sẽ xác nhận giá và thời gian giao qua Zalo.
          Bấm nút dưới để gửi nội dung đơn cho shop.
        </p>
        <pre className="mt-5 max-h-64 overflow-auto rounded-xl bg-paper p-4 text-left text-[13px] whitespace-pre-wrap text-ink">{done.text}</pre>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={async () => {
              await navigator.clipboard?.writeText(done.text).catch(() => {});
              setCopied(true);
              window.open(SITE.zaloUrl, "_blank", "noopener");
            }}
            className="inline-flex items-center gap-2 rounded-full bg-[#0068ff] px-6 py-2.5 font-semibold text-white"
          >
            <ZaloIcon className="size-6" /> Sao chép & gửi qua Zalo
          </button>
          <a href={`tel:${SITE.phoneTel}`} className="rounded-full border-2 border-clay px-6 py-2.5 font-semibold text-clay">
            Gọi {SITE.phoneDisplay}
          </a>
        </div>
        {copied && <p className="mt-3 text-sm text-clay">Đã sao chép nội dung đơn — dán vào khung chat Zalo để gửi shop.</p>}
        <Link href="/" className="mt-6 inline-block text-sm font-semibold text-earth hover:text-clay">← Tiếp tục mua sắm</Link>
      </div>
    );

  if (!items.length)
    return (
      <div className="mx-auto max-w-lg py-16 text-center">
        <Image src="/logo/icon.png" alt="" width={80} height={80} className="mx-auto" />
        <h1 className="mt-4 font-display text-3xl text-earth-dark">Giỏ hàng đang trống</h1>
        <p className="mt-2 text-muted">Chọn hoa, trái cây hoặc giỏ quà để bắt đầu.</p>
        <Link href="/" className="mt-6 inline-block rounded-full bg-clay px-6 py-2.5 font-semibold text-white">Về trang chủ</Link>
      </div>
    );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: string[] = [];
    const phone = /^(0|\+84)\d{9}$/;
    if (!f.buyerName.trim()) errs.push("Nhập tên người đặt.");
    if (!phone.test(f.buyerPhone.replace(/\s/g, ""))) errs.push("Số điện thoại người đặt chưa đúng.");
    if (!f.receiverName.trim()) errs.push("Nhập tên người nhận.");
    if (!phone.test(f.receiverPhone.replace(/\s/g, ""))) errs.push("Số điện thoại người nhận chưa đúng.");
    if (!f.address.trim()) errs.push("Nhập địa chỉ giao hàng.");
    if (mode === "scheduled" && (!f.date || f.date < minDate)) errs.push(`Chọn ngày giao từ ${minDate.split("-").reverse().join("/")}.`);
    setErrors(errs);
    if (errs.length) return;

    const code = "NA" + Date.now().toString(36).toUpperCase().slice(-6);
    const lines = [
      `ĐƠN ĐẶT HÀNG ${code} — Ngọc An Farmers Market`,
      ...items.map((i) => `• ${i.name} × ${i.qty} — ${i.price == null ? "Liên hệ" : formatPrice(i.price * i.qty)}`),
      `Tạm tính: ${formatPrice(subtotal)}${hasContactPrice ? " (+ sản phẩm giá liên hệ)" : ""}`,
      `Giao hàng: ${mode === "express" ? "Hỏa tốc 120–180 phút" : `${f.date.split("-").reverse().join("/")}, ${f.slot}`}${f.custom ? " — mẫu thiết kế riêng" : ""}`,
      `Khu vực: ${f.zone === "near" ? "Trong bán kính 5 km" : "Ngoài 5 km"} · Phí giao: ${shipping}`,
      `Người đặt: ${f.buyerName} – ${f.buyerPhone}`,
      `Người nhận: ${f.receiverName} – ${f.receiverPhone}`,
      `Địa chỉ: ${f.address}`,
      f.card && `Nội dung thiệp: ${f.card}`,
      f.note && `Ghi chú: ${f.note}`,
      `Thanh toán: ${f.payment}`,
      needsDeposit && "Đơn từ 2 triệu: đặt cọc 30–50% theo chính sách.",
    ].filter(Boolean) as string[];
    setDone({ code, text: lines.join("\n") });
    clear();
    window.scrollTo({ top: 0 });
  };

  const input = "w-full rounded-lg border border-line bg-white px-3 py-2 outline-none focus:border-clay";
  const label = "mb-1 block text-sm font-medium text-earth-dark";

  return (
    <form onSubmit={submit} className="grid gap-6 lg:grid-cols-[1fr_400px]" noValidate>
      <div className="space-y-6">
        <section className="overflow-hidden rounded-2xl border border-line bg-white">
          <h2 className="border-b border-line px-5 py-3 font-display text-xl text-earth-dark">Giỏ hàng ({items.length})</h2>
          <ul className="divide-y divide-line">
            {items.map((i) => (
              <li key={i.id} className="flex gap-4 p-4">
                <Link href={`/san-pham/${i.id}`} className="relative size-20 shrink-0 overflow-hidden rounded-lg border border-line bg-white">
                  {i.image ? <Image src={i.image} alt="" fill sizes="80px" className="object-contain p-1" /> : <NoImage label="" />}
                </Link>
                <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:items-center">
                  <div className="min-w-0 flex-1">
                    <Link href={`/san-pham/${i.id}`} className="line-clamp-2 font-semibold text-ink hover:text-clay">{i.name}</Link>
                    <p className="text-sm text-muted">{formatPrice(i.price)}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-lg border border-line">
                      <button type="button" className="px-2.5 py-1" onClick={() => setQty(i.id, i.qty - 1)} aria-label="Giảm">−</button>
                      <span className="w-8 text-center text-sm font-semibold">{i.qty}</span>
                      <button type="button" className="px-2.5 py-1" onClick={() => setQty(i.id, i.qty + 1)} aria-label="Tăng">+</button>
                    </div>
                    <span className="w-28 text-right font-semibold text-ember">{i.price == null ? "Liên hệ" : formatPrice(i.price * i.qty)}</span>
                    <button type="button" onClick={() => remove(i.id)} className="text-muted hover:text-ember" aria-label={`Xóa ${i.name}`}>
                      <TrashIcon className="size-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-display text-xl text-earth-dark">Thông tin đặt hàng</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><label className={label} htmlFor="bn">Người đặt *</label><input id="bn" className={input} value={f.buyerName} onChange={(e) => set("buyerName", e.target.value)} autoComplete="name" /></div>
            <div><label className={label} htmlFor="bp">SĐT người đặt (Zalo) *</label><input id="bp" className={input} value={f.buyerPhone} onChange={(e) => set("buyerPhone", e.target.value)} inputMode="tel" autoComplete="tel" /></div>
            <div><label className={label} htmlFor="rn">Người nhận *</label><input id="rn" className={input} value={f.receiverName} onChange={(e) => set("receiverName", e.target.value)} /></div>
            <div><label className={label} htmlFor="rp">SĐT người nhận *</label><input id="rp" className={input} value={f.receiverPhone} onChange={(e) => set("receiverPhone", e.target.value)} inputMode="tel" /></div>
            <div className="sm:col-span-2"><label className={label} htmlFor="ad">Địa chỉ nhận *</label><input id="ad" className={input} value={f.address} onChange={(e) => set("address", e.target.value)} placeholder="Số nhà, đường, phường, TP.HCM" /></div>
          </div>

          <fieldset className="mt-5">
            <legend className={label}>Khu vực giao</legend>
            <div className="flex flex-wrap gap-4 text-sm">
              <label className="flex items-center gap-2"><input type="radio" className="accent-clay" checked={f.zone === "near"} onChange={() => set("zone", "near")} /> Trong bán kính 5 km từ cửa hàng</label>
              <label className="flex items-center gap-2"><input type="radio" className="accent-clay" checked={f.zone === "far"} onChange={() => set("zone", "far")} /> Ngoài 5 km</label>
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className={label}>Thời gian giao</legend>
            <label className="mb-2 flex items-center gap-2 text-sm"><input type="checkbox" className="accent-clay" checked={f.custom} onChange={(e) => set("custom", e.target.checked)} /> Mẫu thiết kế riêng theo yêu cầu</label>
            <div className="flex flex-wrap gap-4 text-sm">
              <label className={`flex items-center gap-2 ${mustSchedule ? "opacity-50" : ""}`}>
                <input type="radio" className="accent-clay" disabled={mustSchedule} checked={mode === "express"} onChange={() => set("mode", "express")} /> Giao hỏa tốc 120–180 phút (mẫu có sẵn)
              </label>
              <label className="flex items-center gap-2"><input type="radio" className="accent-clay" checked={mode === "scheduled"} onChange={() => set("mode", "scheduled")} /> Hẹn ngày giờ</label>
            </div>
            {mustSchedule && (
              <p className="mt-2 rounded-lg bg-cream px-3 py-2 text-[13px] text-earth-dark">
                {f.custom ? "Mẫu thiết kế riêng" : "Đơn từ 2 triệu"} cần đặt trước tối thiểu 1 ngày — chọn ngày giao từ hôm sau.
              </p>
            )}
            {mode === "scheduled" && (
              <div className="mt-3 grid gap-4 sm:grid-cols-2">
                <div><label className={label} htmlFor="dt">Ngày giao *</label><input id="dt" type="date" min={minDate} className={input} value={f.date} onChange={(e) => set("date", e.target.value)} /></div>
                <div>
                  <label className={label} htmlFor="sl">Khung giờ</label>
                  <select id="sl" className={input} value={f.slot} onChange={(e) => set("slot", e.target.value)}>
                    {SLOTS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>
            )}
          </fieldset>

          <div className="mt-5 grid gap-4">
            <div><label className={label} htmlFor="cd">Nội dung thiệp / lời nhắn (miễn phí)</label><textarea id="cd" rows={3} className={input} value={f.card} onChange={(e) => set("card", e.target.value)} placeholder="VD: Chúc mẹ sinh nhật vui vẻ, luôn bình an!" /></div>
            <div><label className={label} htmlFor="nt">Ghi chú cho shop</label><textarea id="nt" rows={2} className={input} value={f.note} onChange={(e) => set("note", e.target.value)} /></div>
          </div>

          <fieldset className="mt-5">
            <legend className={label}>Hình thức thanh toán</legend>
            <div className="grid gap-2 text-sm sm:grid-cols-2">
              {PAYMENT_METHODS.map((m) => (
                <label key={m} className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${f.payment === m ? "border-clay bg-cream" : "border-line"}`}>
                  <input type="radio" className="accent-clay" checked={f.payment === m} onChange={() => set("payment", m)} /> {m}
                </label>
              ))}
            </div>
          </fieldset>
        </section>
      </div>

      <aside className="h-fit space-y-4 lg:sticky lg:top-40">
        <section className="rounded-2xl border border-line bg-white p-5">
          <h2 className="font-display text-xl text-earth-dark">Tóm tắt đơn</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-muted">Tạm tính</dt><dd className="font-semibold">{formatPrice(subtotal)}</dd></div>
            {hasContactPrice && <p className="text-[13px] text-muted">+ Sản phẩm giá liên hệ: shop báo giá khi xác nhận.</p>}
            <div className="flex justify-between gap-4"><dt className="text-muted">Phí giao</dt><dd className="text-right">{shipping}</dd></div>
          </dl>
          {needsDeposit && (
            <p className="mt-3 rounded-lg bg-cream px-3 py-2 text-[13px] text-earth-dark">Đơn từ 2 triệu đồng: đặt cọc 30–50%, shop chuẩn bị sau khi nhận cọc.</p>
          )}
          {errors.length > 0 && (
            <ul className="mt-3 space-y-1 rounded-lg bg-ember/10 px-3 py-2 text-[13px] text-ember" role="alert">
              {errors.map((e) => <li key={e}>{e}</li>)}
            </ul>
          )}
          <button type="submit" className="mt-4 w-full rounded-lg bg-clay py-3 font-semibold text-white hover:bg-clay-dark">Gửi yêu cầu đặt hàng</button>
          <p className="mt-3 text-[12.5px] leading-relaxed text-muted">
            Đơn trên web là yêu cầu đặt. Shop xác nhận giá, thời gian giao qua Zalo và gửi ảnh thành phẩm trước khi giao.
            Xem <Link href="/chinh-sach" className="text-clay underline">chính sách</Link>.
          </p>
        </section>
      </aside>
    </form>
  );
}
