import type { Metadata } from "next";
import { POLICY } from "@/lib/policy";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

export const metadata: Metadata = { title: "Chính sách bán hàng" };

export default function PolicyPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb items={[{ label: "Chính sách bán hàng" }]} />
      <div className="mt-5 grid gap-8 lg:grid-cols-[260px_1fr]">
        <nav aria-label="Mục lục" className="h-fit rounded-xl border border-line bg-white p-4 lg:sticky lg:top-40">
          <p className="font-display text-lg text-earth-dark">Mục lục</p>
          <ol className="mt-2 space-y-1.5 text-sm">
            {POLICY.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-ink hover:text-clay">{i + 1}. {s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <article className="rounded-2xl border border-line bg-white p-6 md:p-10">
          <h1 className="font-display text-3xl text-earth-dark md:text-4xl">Chính sách bán hàng</h1>
          <p className="mt-2 text-muted">Ngọc An Farmers Market — áp dụng cho mọi đơn đặt tại cửa hàng, qua web, Zalo và mạng xã hội.</p>
          {POLICY.map((s, i) => (
            <section key={s.id} id={s.id} className="mt-9 scroll-mt-44">
              <h2 className="font-display text-2xl text-earth-dark">
                <span className="text-clay">{i + 1}.</span> {s.title}
              </h2>
              <ul className="mt-3 space-y-2.5 leading-relaxed">
                {s.items.map((it) => (
                  <li key={it.text} className="relative pl-5 before:absolute before:top-[0.7em] before:left-0 before:size-1.5 before:rounded-full before:bg-sand">
                    {it.label && <b className="text-earth-dark">{it.label}: </b>}
                    {it.text}
                  </li>
                ))}
              </ul>
              {s.table && (
                <table className="mt-4 w-full overflow-hidden rounded-xl text-sm">
                  <tbody>
                    {s.table.map((r) => (
                      <tr key={r.label} className="border-b border-line last:border-0">
                        <th className="w-1/3 bg-cream px-4 py-2.5 text-left font-semibold text-earth-dark">{r.label}</th>
                        <td className="bg-paper px-4 py-2.5">{r.text}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
