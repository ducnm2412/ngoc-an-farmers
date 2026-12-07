"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "@/components/icons";

export type OccasionSlide = {
  slug: string;
  tab: string; // tên ngắn trên thanh chọn dịp
  eyebrow: string;
  title: [string, string];
  badge: string;
  perks: [string, string][]; // [dòng nhỏ, dòng đậm]
  images: string[]; // 3 ảnh: lớn, nhỏ trên, nhỏ dưới
  accent: string; // màu tiêu đề
  accent2: string; // màu dòng tiêu đề thứ hai
  bg: string; // màu nền slide
};

/** Banner quà theo dịp: cụm 3 ảnh bên trái, thanh chọn dịp + nội dung bên phải. */
export function OccasionBanner({ slides }: { slides: OccasionSlide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % slides.length), 6000);
    return () => clearTimeout(t);
  }, [i, paused, slides.length]);

  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);

  return (
    <section
      className="relative overflow-hidden rounded-2xl border border-line"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Quà theo dịp lễ"
    >
      {slides.map((s, idx) => {
        const on = idx === i;
        return (
          <div
            key={s.slug}
            className={`${on ? "relative opacity-100" : "pointer-events-none absolute inset-0 opacity-0"} transition-opacity duration-700`}
            style={{ background: s.bg }}
            aria-hidden={!on}
          >
            {/* logo Ngọc An mờ phía sau phần chữ */}
            <Image
              src="/logo/icon.png"
              alt=""
              width={256}
              height={256}
              aria-hidden
              className="pointer-events-none absolute top-1/2 right-[12%] hidden size-[20rem] -translate-y-1/2 opacity-[0.08] select-none md:block"
            />

            <div className="relative grid grid-cols-[minmax(0,1fr)] items-center gap-6 px-5 pt-6 pb-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:px-14 md:pt-7 md:pb-11">
              {/* Cụm ảnh: 1 ảnh lớn + 2 ảnh nhỏ xếp chồng */}
              <div className="relative order-2 h-[230px] sm:h-[280px] md:order-1 md:h-[300px]">
                <Photo src={s.images[0]} className="absolute top-0 left-0 h-full w-[61%]" eager={idx === 0} big />
                <Photo src={s.images[1]} className="absolute top-0 right-0 h-[calc(50%-6px)] w-[37%]" />
                <Photo src={s.images[2]} className="absolute right-0 bottom-0 h-[calc(50%-6px)] w-[37%]" />
              </div>

              {/* Nội dung */}
              <div className="order-1 min-w-0 text-center md:order-2">
                {/* Thanh chọn dịp */}
                <div className="no-scrollbar -mx-5 flex gap-1 overflow-x-auto px-5 md:mx-auto md:w-fit md:max-w-full md:px-0">
                  {slides.map((t, tIdx) => {
                    const active = tIdx === i;
                    return (
                      <button
                        key={t.slug}
                        type="button"
                        tabIndex={on ? 0 : -1}
                        onClick={() => setI(tIdx)}
                        className={`shrink-0 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap transition ${
                          active ? "text-white" : "border-line bg-white/80 text-ink/75 hover:text-ink"
                        }`}
                        style={active ? { background: s.accent, borderColor: s.accent } : undefined}
                        aria-pressed={active}
                      >
                        {t.tab}
                      </button>
                    );
                  })}
                </div>

                <div key={on ? "on" : "off"} className={on ? "animate-rise" : ""}>
                  <h2 className="mt-4 font-display leading-[1.05] font-bold">
                    <span className="block text-[2.3rem] text-earth-dark md:text-5xl">{s.title[0]}</span>
                    <span className="block text-[2.1rem] md:text-[2.9rem]" style={{ color: s.accent }}>
                      {s.title[1]}
                    </span>
                  </h2>
                  <p
                    className="mt-3 inline-block rounded-full px-5 py-1.5 text-[13px] font-bold tracking-wide text-white uppercase md:text-sm"
                    style={{ background: s.accent2 }}
                  >
                    {s.badge}
                  </p>
                  <ul className="mx-auto mt-4 grid max-w-md grid-cols-2 gap-2.5">
                    {s.perks.map(([small, bold]) => (
                      <li key={bold} className="rounded-full border bg-white px-3 py-1.5 leading-tight" style={{ borderColor: `${s.accent}33` }}>
                        <span className="block text-[11.5px] text-ink/70">{small}</span>
                        <span className="block text-[13px] font-bold uppercase md:text-sm" style={{ color: s.accent }}>
                          {bold}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`/dip/${s.slug}`}
                    tabIndex={on ? 0 : -1}
                    className="mt-4 inline-block rounded-full px-6 py-2 text-sm font-semibold text-white transition hover:opacity-90"
                    style={{ background: s.accent }}
                  >
                    Xem các mẫu quà →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        );
      })}

      <button
        type="button"
        onClick={() => go(-1)}
        className="absolute top-1/2 left-3 hidden size-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-earth-dark hover:bg-white md:grid"
        aria-label="Dịp trước"
      >
        <ChevronLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => go(1)}
        className="absolute top-1/2 right-3 hidden size-9 -translate-y-1/2 place-items-center rounded-full border border-line bg-white/90 text-earth-dark hover:bg-white md:grid"
        aria-label="Dịp sau"
      >
        <ChevronRight className="size-4" />
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
        {slides.map((s, idx) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => setI(idx)}
            className={`h-1.5 rounded-full transition-all ${idx === i ? "w-6 bg-earth" : "w-1.5 bg-earth/30"}`}
            aria-label={`Dịp ${s.tab}`}
            aria-current={idx === i}
          />
        ))}
      </div>
    </section>
  );
}

function Photo({ src, className, eager, big }: { src: string; className: string; eager?: boolean; big?: boolean }) {
  return (
    <div className={`${className} overflow-hidden rounded-2xl bg-white`}>
      <Image
        src={src}
        alt=""
        fill
        quality={90}
        sizes={big ? "(min-width: 768px) 420px, 60vw" : "(min-width: 768px) 260px, 37vw"}
        loading={eager ? "eager" : "lazy"}
        className="object-cover"
      />
    </div>
  );
}

/** Dải ô ảnh tròn cho từng dịp. */
export function OccasionTiles({ items }: { items: { slug: string; name: string; image: string | null }[] }) {
  return (
    <ul className="no-scrollbar -mx-4 flex gap-4 overflow-x-auto px-4 pb-1 lg:mx-0 lg:justify-between lg:px-0">
      {items.map((o) => (
        <li key={o.slug} className="shrink-0">
          <Link href={`/dip/${o.slug}`} className="group flex w-[92px] flex-col items-center gap-2 text-center">
            <span className="relative block size-[84px] overflow-hidden rounded-full border-2 border-sand-soft bg-white shadow-sm transition group-hover:border-clay">
              {o.image && (
                <Image src={o.image} alt="" fill sizes="84px" className="object-cover transition duration-500 group-hover:scale-110" />
              )}
            </span>
            <span className="text-[13px] leading-tight font-semibold text-earth-dark group-hover:text-clay">{o.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
