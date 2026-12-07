import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { byOccasion, OCCASIONS } from "@/lib/catalog";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { NoImage } from "@/components/product/ProductCard";

export const metadata: Metadata = {
  title: "Quà theo dịp",
  description: "Chọn hoa, trái cây, giỏ quà theo từng dịp: sinh nhật, 20/11, 8/3, khai trương, cúng lễ…",
};

export default function OccasionsPage() {
  const cards = OCCASIONS.map((o) => {
    const list = byOccasion(o.slug);
    return { ...o, count: list.length, cover: list.find((p) => p.images.length)?.images[0] ?? null };
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-6">
      <Breadcrumb items={[{ label: "Quà theo dịp" }]} />
      <h1 className="mt-4 font-display text-3xl text-earth-dark">Quà theo dịp</h1>
      <p className="mt-2 max-w-2xl text-muted">
        Chọn nhanh hoa, trái cây và giỏ quà phù hợp cho từng dịp. Cần mẫu riêng, nhắn Zalo để shop tư vấn.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.slug}
            href={`/dip/${c.slug}`}
            className="group overflow-hidden rounded-xl border border-line bg-white transition hover:border-clay hover:shadow-md"
          >
            <div className="relative aspect-[4/3] bg-white">
              {c.cover ? (
                <Image
                  src={c.cover}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 300px, (min-width: 640px) 33vw, 50vw"
                  className="object-contain p-3 transition duration-500 group-hover:scale-105"
                />
              ) : (
                <NoImage />
              )}
            </div>
            <div className="border-t border-line px-4 py-3">
              <h2 className="font-semibold text-earth-dark group-hover:text-clay">{c.name}</h2>
              <p className="text-sm text-muted">{c.count > 0 ? `${c.count} sản phẩm` : "Đặt theo yêu cầu"}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
