"use client";

import Image from "next/image";
import { useState } from "react";
import { NoImage } from "./ProductCard";

export function Gallery({ images, name }: { images: string[]; name: string }) {
  const [i, setI] = useState(0);
  if (!images.length)
    return (
      <div className="aspect-square overflow-hidden rounded-2xl border border-line">
        <NoImage />
      </div>
    );
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-white">
        <Image src={images[i]} alt={name} fill preload sizes="(min-width: 1024px) 560px, 100vw" className="object-contain p-3" />
      </div>
      {images.length > 1 && (
        <div className="mt-3 flex gap-2">
          {images.map((src, idx) => (
            <button
              key={src}
              type="button"
              onClick={() => setI(idx)}
              className={`relative size-20 overflow-hidden rounded-lg border-2 bg-white ${idx === i ? "border-clay" : "border-line"}`}
              aria-label={`Ảnh ${idx + 1}`}
            >
              <Image src={src} alt="" fill sizes="80px" className="object-contain p-1" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
