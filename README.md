# Bản sao tĩnh — Trang chủ STAGING Bảo vệ Ngày & Đêm – CN Tây Bắc Sài Gòn

Bản sao y nguyên https://staging.baovengayvademtaybacsg.com/ (tải ngày 18/12/2026) để feedback từng phần. Bản trước đây (sao trang chủ đang chạy) nằm ở commit `ad6661e`.

Chỉ vá những chỗ không nhìn thấy:
- Menu / footer / nút: link trang trỏ về https://baovengayvademtaybacsg.com/ (staging có khoá đăng nhập)
- `noindex, nofollow` — không để Google index bản trùng
- GTM-MM5MNR6V / GTM-KHBWNQ4W / G-D5B3MLPKQH → mã giả — người xem bản sao không lọt vào số liệu thật
- admin-ajax + wp-json → `.invalid` — form "Đăng ký nhận báo giá", nút liên hệ nổi, chấm sao không gửi gì đi

Chỉnh thêm theo yêu cầu (18/12): header có nút đỏ **HOTLINE TƯ VẤN 0931 638 768** cuối menu (chép từ mockup Hóc Môn) + đường kẻ dưới header; hiện từ 768px, mobile ẩn (đã có nút gọi nổi).

Hero dựng lại theo bố cục hero trang chủ In Siêu Tốc (18/12): huy hiệu Google · H1 · đoạn mô tả · 6 ý tick (rút từ nội dung trang) · 1 ảnh nền tĩnh (đã bỏ slide + ảnh thứ 2) · dải ảnh nhân viên + logo khách hàng + 4 số liệu (giữ nguyên staging) + nút Hotline / Zalo. Màu, font, tooltip theo hệ Tây Bắc.

Giữ nguyên lỗi của staging: font Inter nạp từ tên miền site thật bị chặn CORS → trang hiện bằng font dự phòng (staging cũng vậy).
