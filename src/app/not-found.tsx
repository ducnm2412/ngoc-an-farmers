import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-20 text-center">
      <Image src="/logo/icon.png" alt="" width={80} height={80} className="mx-auto" />
      <h1 className="mt-4 font-display text-3xl text-earth-dark">Không tìm thấy trang</h1>
      <p className="mt-2 text-muted">Sản phẩm có thể đã hết hoặc đường dẫn chưa đúng.</p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-clay px-6 py-2.5 font-semibold text-white">Về trang chủ</Link>
    </div>
  );
}
