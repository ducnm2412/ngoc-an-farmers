"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "@/components/icons";

export type Slide = {
  eyebrow: string;
  title: string;
  text?: string;
  cta: { label: string; href: string };
  image: string;
  position?: string; // object-position cho ảnh, mặc định "center"
  tone?: string; // màu nhấn của dòng nhỏ và nút bấm
};

export type Promo = {
  title: string;
  text?: string;
  cta: { label: string; href: string; external?: boolean };
  bg: string; // màu nhấn của tiêu đề và nút
  image: string;
  position?: string;
};

/** Banner đầu trang: slider lớn bên trái + 2 thẻ bằng nhau bên phải (tổng chiều cao bằng slider). */
export function HeroSlider({ slides, promos }: { slides: Slide[]; promos: Promo[] }) {
  return (
    <section className="grid gap-4 lg:h-[440px] lg:grid-cols-[minmax(0,2.3fr)_minmax(0,1fr)]" aria-label="Banner">
      <Carousel slides={slides} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
        {promos.map((p) => (
          <PromoCard key={p.title} p={p} />
        ))}
      </div>
    </section>
  );
}

function Carousel({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setI((x) => (x + 1) % slides.length), 6500);
    return () => clearTimeout(t);
  }, [i, paused, slides.length]);

  const go = (d: number) => setI((x) => (x + d + slides.length) % slides.length);

  return (
    <div
      className="@container relative h-[480px] overflow-hidden rounded-2xl bg-cream sm:h-[420px] lg:h-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
    >
      {slides.map((s, idx) => {
        const on = idx === i;
        return (
          <div
            key={s.title}
            className={`absolute inset-0 transition-opacity duration-700 ${on ? "opacity-100" : "pointer-events-none opacity-0"}`}
            aria-hidden={!on}
          >
            {/* Ảnh tràn khung, giữ nguyên màu — không phủ lớp tối */}
            <Image
              src={s.image}
              alt=""
              fill
              quality={100}
              sizes="(min-width: 1024px) 70vw, 100vw"
              loading={idx === 0 ? "eager" : "lazy"}
              preload={idx === 0}
              className="object-cover"
              style={{ objectPosition: s.position ?? "center" }}
            />

            {/* Ô chữ kem trong mờ (kính mờ) ở góc dưới trái, chữ và nút cùng một hàng, không đổ bóng */}
            <div
              key={on ? "on" : "off"}
              className={`absolute inset-x-4 bottom-4 flex flex-col items-start gap-4 rounded-2xl border border-white/60 bg-cream/75 px-5 py-4 backdrop-blur-md sm:right-auto sm:max-w-[calc(100%-2rem)] sm:flex-row sm:items-center sm:gap-6 sm:px-6 lg:bottom-5 lg:left-5 lg:max-w-[calc(100%-2.5rem)] ${
                on ? "animate-rise" : ""
              }`}
            >
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase md:text-xs" style={{ color: s.tone ?? "#a8592c" }}>
                  {s.eyebrow}
                </p>
                <h2 className="mt-1 font-display text-[1.5rem] leading-tight text-earth-dark sm:text-[clamp(1.1rem,2.9cqw,1.75rem)] sm:whitespace-nowrap">{s.title}</h2>
                {s.text && <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink/80">{s.text}</p>}
              </div>
              <Link
                href={s.cta.href}
                tabIndex={on ? 0 : -1}
                className="shrink-0 rounded-full px-6 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition hover:opacity-90 md:text-[15px]"
                style={{ background: s.tone ?? "#a8592c" }}
              >
                {s.cta.label}
              </Link>
            </div>
          </div>
        );
      })}

      {/* Điều khiển ở góc trên phải, không đè lên ô chữ */}
      <div className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-white/90 px-2 py-1.5">
        <button type="button" onClick={() => go(-1)} className="rounded-full p-1 text-earth-dark hover:bg-cream" aria-label="Banner trước">
          <ChevronLeft className="size-4" />
        </button>
        {slides.map((s, idx) => (
          <button
            key={s.title}
            type="button"
            onClick={() => setI(idx)}
            className={`h-2 rounded-full transition-all ${idx === i ? "w-6 bg-clay" : "w-2 bg-earth/25"}`}
            aria-label={`Banner ${idx + 1}`}
            aria-current={idx === i}
          />
        ))}
        <button type="button" onClick={() => go(1)} className="rounded-full p-1 text-earth-dark hover:bg-cream" aria-label="Banner sau">
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

function PromoCard({ p }: { p: Promo }) {
  const btn = "shrink-0 rounded-full px-4 py-1.5 text-[13px] font-semibold whitespace-nowrap text-white transition hover:opacity-90";
  return (
    <div className="relative h-52 overflow-hidden rounded-2xl bg-cream lg:h-full">
      {/* Ảnh tràn khung, giữ nguyên màu — không phủ lớp tối */}
      <Image
        src={p.image}
        alt=""
        fill
        quality={100}
        sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
        style={{ objectPosition: p.position ?? "center" }}
      />
      {/* Ô chữ kem trong mờ (kính mờ) ở góc dưới trái, tiêu đề và nút cùng một hàng, không đổ bóng */}
      <div className="absolute bottom-3 left-3 flex max-w-[calc(100%-1.5rem)] items-center gap-3 rounded-xl border border-white/60 bg-cream/75 py-2.5 pr-2.5 pl-4 backdrop-blur-md">
        <div className="min-w-0">
          <h3 className="font-display text-base leading-snug xl:text-[1.1rem]" style={{ color: p.bg }}>
            {p.title}
          </h3>
          {p.text && <p className="mt-0.5 text-[12.5px] leading-snug text-ink/80">{p.text}</p>}
        </div>
        {p.cta.external ? (
          <a href={p.cta.href} target="_blank" rel="noopener" className={btn} style={{ background: p.bg }}>
            {p.cta.label}
          </a>
        ) : (
          <Link href={p.cta.href} className={btn} style={{ background: p.bg }}>
            {p.cta.label}
          </Link>
        )}
      </div>
    </div>
  );
}
