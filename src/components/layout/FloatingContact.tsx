import { SITE } from "@/lib/site";
import { FacebookIcon, PhoneIcon, ZaloIcon } from "@/components/icons";

/** Nút liên hệ nổi trên mọi trang (F9). */
export function FloatingContact() {
  const btn =
    "grid size-12 place-items-center rounded-full shadow-lg ring-4 ring-white/70 transition hover:scale-105";
  return (
    <div className="fixed right-4 bottom-5 z-40 flex flex-col gap-3">
      <a href={SITE.facebookUrl} target="_blank" rel="noopener" aria-label="Nhắn tin Facebook" className={`${btn} bg-[#1877f2] text-white`}>
        <FacebookIcon className="size-6" />
      </a>
      <a href={`tel:${SITE.phoneTel}`} aria-label={`Gọi ${SITE.phoneDisplay}`} className={`${btn} bg-clay text-white`}>
        <PhoneIcon className="size-6" />
      </a>
      <a href={SITE.zaloUrl} target="_blank" rel="noopener" aria-label="Chat Zalo" className={`${btn} bg-white text-[#0068ff]`}>
        <ZaloIcon className="size-9" />
      </a>
    </div>
  );
}
