import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GROUPS, subHref } from "@/lib/catalog";
import { SITE } from "@/lib/site";

export const metadata: Metadata = { title: "Giới thiệu" };

const SLOGANS = [
  { text: "Vào Ngọc An – chạm Bình An", for: "Lời chào của cửa hàng" },
  { text: "Gửi trọn yêu thương – thay lời muốn nói", for: "Hoa tươi, quà tặng" },
  { text: "Giữ trọn lễ nghi – tâm an thành kính", for: "Mâm lễ, cúng giỗ" },
  { text: "Tinh hoa nông sản Việt – đặc sản chuẩn OCOP – tuyển chọn tận tâm", for: "Thực phẩm dinh dưỡng, trái cây Việt" },
  { text: "Vị lành tự nhiên – tươi mới mỗi ngày", for: "Trái cây tươi, sản phẩm nhà làm" },
  { text: "Khơi nguồn sinh khí – đong đầy tài lộc", for: "Cây xanh phong thủy" },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <section className="grid items-center gap-8 rounded-3xl bg-cream p-6 md:grid-cols-2 md:p-12">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-clay uppercase">Câu chuyện Ngọc An</p>
          <h1 className="mt-3 font-display text-4xl leading-tight text-earth-dark">{SITE.tagline}</h1>
          <p className="mt-4 leading-relaxed text-ink/85">
            Ngọc An Farmers Market ra đời từ một mong muốn giản dị: <em>người Việt cũng được thưởng thức sản phẩm Việt chất lượng</em>.
            Chúng tôi không chạy theo hàng nhập khẩu, mà tìm đến những nhà vườn, hợp tác xã và cơ sở OCOP để mang nông sản Việt tốt nhất về một chỗ.
          </p>
          <p className="mt-3 leading-relaxed text-ink/85">
            Hoa tươi, trái cây, quà tặng, mâm lễ, thực phẩm dinh dưỡng và cây xanh — đủ cho những dịp quan trọng của một gia đình,
            cùng các sản phẩm nhà làm như nước ép, bánh bò, yaourt.
          </p>
        </div>
        <Image src="/logo/logo-day-du.png" alt="Logo Ngọc An Farmers Market" width={720} height={340} className="mx-auto w-full max-w-md" />
      </section>

      <section className="mt-12 grid gap-5 md:grid-cols-3">
        {[
          ["Ưu tiên hàng Việt", "Nông sản đạt VietGAP/GlobalGAP, đặc sản OCOP, hàng xuất khẩu — nguồn gốc rõ ràng, tuyển chọn kỹ."],
          ["Đủ ở một nơi", "Hoa, trái cây, quà tặng, mâm lễ, cây xanh: đặt một lần, giao một chuyến, gửi ảnh duyệt trước."],
          ["Tận tâm từng đơn", "Miễn phí thiệp, hỗ trợ soạn lời chúc; đổi mới hoặc hoàn tiền nếu sản phẩm lỗi khi nhận."],
        ].map(([t, d]) => (
          <div key={t} className="rounded-2xl border border-line bg-white p-6">
            <h2 className="font-display text-xl text-earth-dark">{t}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{d}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="font-display text-2xl text-earth-dark">Những lời Ngọc An muốn gửi</h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {SLOGANS.map((s) => (
            <li key={s.text} className="rounded-xl border-l-4 border-clay bg-white px-5 py-4">
              <p className="font-display text-lg text-earth-dark italic">“{s.text}”</p>
              <p className="mt-1 text-xs text-muted">{s.for}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12 rounded-2xl bg-earth p-8 text-center text-cream">
        <h2 className="font-display text-2xl">Ghé Ngọc An</h2>
        <p className="mt-2 text-cream/85">{SITE.address}</p>
        <div className="mt-5 flex flex-wrap justify-center gap-2">
          {GROUPS.map((g) => (
            <Link key={g.slug} href={subHref(g.slug, [])} className="rounded-full bg-white/10 px-4 py-1.5 text-sm hover:bg-clay">{g.name}</Link>
          ))}
        </div>
      </section>
    </div>
  );
}
