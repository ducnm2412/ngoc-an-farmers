// Thông tin cửa hàng hiển thị trên web.
// Lưu ý: SĐT và địa chỉ lấy từ form brief — cần chị Thúy xác nhận được đăng công khai.
export const SITE = {
  name: "Ngọc An Farmers Market",
  tagline: "Trao gửi yêu thương, đong đầy Bình An",
  heroSlogan: "Vào Ngọc An – chạm Bình An",
  phoneDisplay: "094 518 88 19",
  phoneTel: "+84945188819",
  zaloUrl: "https://zalo.me/0945188819",
  address:
    "Số 70 đường An Mỹ – Phú Mỹ, khu phố Phú Mỹ 3, phường Bình Dương, TP. Hồ Chí Minh",
  mapsUrl: "https://maps.app.goo.gl/pnTLPBGm2A9Aydju9",
  facebookUrl: "https://www.facebook.com/share/1522FuuKesn/",
  tiktokHandle: "@ngc.an.fruit.bnh",
  tiktokUrl: "https://www.tiktok.com/@ngc.an.fruit.bnh",
  freeShipThreshold: 600_000,
  depositThreshold: 2_000_000,
} as const;

export const PAYMENT_METHODS = [
  "Tiền mặt khi nhận hàng",
  "Chuyển khoản ngân hàng",
  "Ví MoMo",
  "Ví ZaloPay",
  "Quẹt thẻ tại cửa hàng",
] as const;
