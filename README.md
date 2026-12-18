# Bản sao tĩnh — Trang chủ STAGING Bảo vệ Ngày & Đêm – CN Tây Bắc Sài Gòn

Bản sao y nguyên https://staging.baovengayvademtaybacsg.com/ (tải ngày 18/12/2026) để feedback từng phần. Bản trước đây (sao trang chủ đang chạy) nằm ở commit `ad6661e`.

Chỉ vá những chỗ không nhìn thấy:
- Menu / footer / nút: link trang trỏ về https://baovengayvademtaybacsg.com/ (staging có khoá đăng nhập)
- `noindex, nofollow` — không để Google index bản trùng
- GTM-MM5MNR6V / GTM-KHBWNQ4W / G-D5B3MLPKQH → mã giả — người xem bản sao không lọt vào số liệu thật
- admin-ajax + wp-json → `.invalid` — form "Đăng ký nhận báo giá", nút liên hệ nổi, chấm sao không gửi gì đi

Chỉnh thêm theo yêu cầu (18/12): header có nút đỏ **HOTLINE TƯ VẤN 0931 638 768** cuối menu (chép từ mockup Hóc Môn) + đường kẻ dưới header; hiện từ 768px, mobile ẩn (đã có nút gọi nổi).

Hero dựng lại theo bố cục hero trang chủ In Siêu Tốc (18/12): huy hiệu Google · H1 · đoạn mô tả · 4 USP (Đội ngũ chuyên nghiệp · Giám sát 24/7 · Bảo hiểm đến 26 tỷ/vụ · Chuẩn ISO 9001:2015, lấy từ mockup Hóc Môn) · 1 ảnh nền tĩnh; dưới hero là 1 khung: ảnh nhân viên + 3 số liệu (23+ năm · 20+ chi nhánh · 1.000+ nhân viên) + nút Hotline / Zalo. Màu, font, tooltip theo hệ Tây Bắc.

Mục Dịch vụ (18/12): thẻ ảnh kiểu mới — ảnh chụp thật có sẵn trên trang thay cho banner in chữ, tên dịch vụ chữ trắng trên lớp tối, rê chuột hiện nút "Xem chi tiết"; 2 hàng (desktop 4×2, tablet/mobile slider 2 hàng); bỏ "Xem thêm". Link dạng `/dich-vu/…` trỏ về site thật. Link đánh giá Google ở hero = nofollow.

Khối Thông tin công ty (18/12): chữ "Thông tin công ty" nhỏ lại, không còn là heading; tên công ty = "Chi nhánh công ty Cổ phần thương mại dịch vụ Bảo vệ Ngày & Đêm".

Font + cỡ chữ theo trang Hóc Môn (taybac-cong-ty-bao-ve, 18/12): nhúng Inter của trang đó (`ban-sao/inter-hocmon.css`) và bỏ 2 link Inter của Elementor (bị chặn CORS trên staging nên trước đây trang hiện bằng font dự phòng) · H1 36 · H2 26/22 · H3 20/18 · chữ 16/1,7 · menu 15 · bảng 14 · nút 15. Rút khoảng cách Thông tin công ty → Dịch vụ → hàng thẻ.
