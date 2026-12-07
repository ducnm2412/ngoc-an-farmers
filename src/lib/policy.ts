// Chính sách bán hàng — đăng nguyên văn theo tài liệu của chị Thúy (chỉ sửa lỗi gõ).
export type PolicyItem = { label?: string; text: string };
export type PolicySection = {
  id: string;
  title: string;
  items: PolicyItem[];
  table?: { label: string; text: string }[];
};

export const POLICY: PolicySection[] = [
  {
    id: "chat-luong",
    title: "Cam kết chất lượng sản phẩm",
    items: [
      {
        label: "Hoa tươi",
        text: "100% hoa tuyển chọn nhập mới mỗi ngày. Mẫu thiết kế giống mẫu từ 80% – 90%; chênh lệch nhỏ phụ thuộc độ nở tự nhiên của hoa và mùa vụ. Ngọc An Farmers Market có thể thay một số chi tiết nhỏ bằng loại có chất lượng tương đương.",
      },
      {
        label: "Trái cây",
        text: "Nguồn gốc rõ ràng (nhập khẩu chính ngạch, nông sản đạt VietGAP/GlobalGAP, OCOP, sản xuất sạch, an toàn), tuyển chọn kỹ, tươi ngon, không dập nát.",
      },
      {
        label: "Quà tặng và bao bì",
        text: "Đóng gói chỉn chu, sang trọng, đúng định lượng, chủng loại và thương hiệu đã tư vấn.",
      },
    ],
  },
  {
    id: "giao-hang",
    title: "Quy trình xác nhận và giao hàng",
    items: [
      {
        label: "Duyệt mẫu trước khi giao",
        text: "Shop chụp ảnh hoặc quay video thành phẩm gửi qua Zalo/Viber để khách kiểm tra trước khi xuất kho. Đơn hỏa tốc: sau 15 phút gửi ảnh mà khách chưa phản hồi, shop tiến hành giao để đúng tiến độ.",
      },
      { label: "Giao hỏa tốc", text: "Nội thành TP.HCM trong 120 – 180 phút với mẫu có sẵn." },
      { label: "Hàng thiết kế riêng, đơn lớn", text: "Đặt trước tối thiểu 1 ngày." },
    ],
    table: [
      { label: "Miễn phí giao hàng", text: "Đơn từ 600.000đ trong bán kính 5 km" },
      { label: "Ngoài bán kính", text: "Tính theo biểu phí thực tế của đối tác (Grab, Ahamove…)" },
      { label: "Quy định giao nhận", text: "Vận chuyển bằng quy trình chống sốc và giữ nhiệt chuyên biệt" },
      {
        label: "Xác nhận giao quà",
        text: "Nhân viên chụp ảnh tại điểm nhận gửi người đặt; chữ ký hoặc xác nhận của người nhận hộ tính là hoàn tất giao hàng về mặt ngoại quan",
      },
    ],
  },
  {
    id: "dat-hang",
    title: "Đặt hàng và xác nhận đơn hàng",
    items: [
      {
        text: "Khách cung cấp đủ: sản phẩm, số lượng, nội dung thiệp (nếu có), thời gian giao, địa chỉ và số điện thoại người nhận.",
      },
      {
        text: "Đơn được xác nhận khi shop phản hồi thông tin, giá trị đơn và thời gian giao dự kiến. Đơn thuộc diện đặt cọc chỉ được chuẩn bị sau khi nhận tiền cọc.",
      },
      {
        text: "Khách kiểm tra kỹ nội dung thiệp, thông tin người nhận và địa chỉ trước khi xác nhận; shop không chịu trách nhiệm với sai sót từ thông tin khách đã xác nhận.",
      },
    ],
  },
  {
    id: "gia-ban",
    title: "Giá bán và thay thế sản phẩm",
    items: [
      {
        text: "Giá được thông báo và xác nhận trước khi chốt đơn. Phí phát sinh (giao hàng, giao gấp, yêu cầu đặc biệt) được báo rõ trước khi thực hiện.",
      },
      {
        text: "Giá hoa và trái cây có thể thay đổi theo mùa vụ, nguồn cung; giá mới chỉ áp dụng khi khách đồng ý.",
      },
      {
        text: "Sản phẩm tạm hết: shop đề xuất sản phẩm tương đương về giá trị, chất lượng và chỉ thay khi khách xác nhận.",
      },
    ],
  },
  {
    id: "giao-khong-thanh-cong",
    title: "Giao hàng không thành công",
    items: [
      {
        text: "Khách đảm bảo người nhận (hoặc người nhận thay) có mặt đúng địa chỉ, khung giờ và cung cấp số điện thoại chính xác.",
      },
      {
        text: "Người nhận không nghe máy, vắng mặt, từ chối nhận hoặc sai thông tin: shop liên hệ người đặt để giao lại hoặc hẹn nhận tại cửa hàng.",
      },
      {
        text: "Chi phí và thời gian giao lại, cách xử lý sản phẩm tươi được trao đổi theo thực tế; phí phát sinh do phía khách thì khách thanh toán khoản hợp lý đã được báo.",
      },
    ],
  },
  {
    id: "thanh-toan",
    title: "Thanh toán, hủy và thay đổi đơn hàng",
    items: [
      {
        label: "Hình thức",
        text: "Tiền mặt, chuyển khoản, ví điện tử (MoMo, ZaloPay), quẹt thẻ tại cửa hàng.",
      },
      {
        label: "Đặt cọc",
        text: "30% – 50% cho đơn từ 2 triệu đồng: lẵng hoa sự kiện lớn, giỏ quà thiết kế riêng, đơn doanh nghiệp số lượng nhiều.",
      },
      {
        label: "Báo trước giờ giao từ 6 tiếng",
        text: "Đổi mẫu, dời lịch miễn phí hoặc bảo lưu tiền cọc cho đơn kế tiếp.",
      },
      {
        label: "Báo khi shop đã cắm hoa / lên giỏ",
        text: "Không hoàn cọc vì nguyên liệu tươi đã cắt gọt theo yêu cầu.",
      },
    ],
  },
  {
    id: "doi-tra",
    title: "Bảo hành, đổi trả và hoàn tiền",
    items: [
      {
        label: "Thời hạn khiếu nại",
        text: "Hoa tươi – ngay khi nhận hàng; trái cây và thực phẩm – trong 24 giờ từ khi nhận.",
      },
      {
        label: "Điều kiện",
        text: "Hư hỏng, dập nát do vận chuyển; trái cây lỗi chất lượng bên trong; giao sai mẫu đã chốt. Khách chụp ảnh hoặc quay video ngay khi phát hiện.",
      },
      {
        label: "Miễn trừ",
        text: "Hư hỏng do bảo quản sai sau khi nhận (nắng gắt, cốp xe nóng, không cấp nước hoặc làm mát đúng cách).",
      },
      {
        label: "Xử lý",
        text: "Đổi sản phẩm tương đương sớm nhất, hoặc hoàn 100% giá trị sản phẩm lỗi qua chuyển khoản trong 12 giờ.",
      },
    ],
  },
  {
    id: "uu-dai",
    title: "Ưu đãi khách hàng thân thiết và doanh nghiệp",
    items: [
      { label: "Tích điểm", text: "1% giá trị mỗi hóa đơn, quy đổi cho lần mua sau." },
      {
        label: "Thành viên",
        text: "Giảm 5% từ đơn thứ 3 với đơn từ 3 triệu đồng; giảm 10% trong tháng sinh nhật.",
      },
      {
        label: "Miễn phí",
        text: "Thiệp thiết kế riêng, bảng chúc mừng, hỗ trợ soạn lời chúc theo dịp.",
      },
      {
        label: "Doanh nghiệp (B2B), cơ quan, tổ chức",
        text: "Xuất hóa đơn VAT, chiết khấu theo số lượng, giao đa điểm theo danh sách.",
      },
    ],
  },
  {
    id: "bao-quan",
    title: "Hướng dẫn bảo quản",
    items: [
      {
        label: "Hoa tươi",
        text: "Đặt nơi thoáng mát, tránh nắng trực tiếp, nguồn nhiệt, gió mạnh; cấp nước theo hướng dẫn; hoa cắm bình nên vệ sinh bình và thay nước định kỳ.",
      },
      {
        label: "Trái cây",
        text: "Bảo quản theo từng loại (nhiệt độ phòng hoặc ngăn lạnh); rửa trước khi dùng; tránh nơi nhiệt độ cao.",
      },
      {
        label: "Quà tặng, sản phẩm đóng gói",
        text: "Nơi khô ráo, sạch, tránh nắng, ẩm và va đập; theo nhãn hoặc hướng dẫn đi kèm với sản phẩm có hạn sử dụng.",
      },
    ],
  },
  {
    id: "bao-mat",
    title: "Bảo mật thông tin và tiếp nhận phản hồi",
    items: [
      {
        text: "Thông tin khách và đơn hàng chỉ dùng để tư vấn, xác nhận, giao nhận, chăm sóc khách; không cung cấp cho bên thứ ba, trừ khi cần để giao hàng hoặc theo yêu cầu cơ quan có thẩm quyền.",
      },
      {
        text: "Góp ý, khiếu nại: liên hệ qua kênh đã dùng khi đặt hàng, kèm mã đơn (nếu có) và hình ảnh/video liên quan.",
      },
      {
        text: "Shop giải quyết phản hồi trên tinh thần thiện chí, minh bạch, bảo đảm quyền lợi hợp lý của khách.",
      },
    ],
  },
];
