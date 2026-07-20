# 9. Hướng dẫn triển khai và kịch bản demo

## Cài đặt

1. Cài Node.js 20 trở lên.
2. Tại thư mục gốc chạy `npm run install:all` và `npm install`.
3. Chạy `npm run dev`.
4. Mở `http://localhost:5173`; kiểm tra API tại `http://localhost:4000/api/health`.

## Kiểm tra trước bảo vệ

- `npm test`: phải pass 8/8.
- `npm run build`: phải tạo `client/dist` không lỗi.
- Xóa `server/data/taskflow.db` nếu cần reset dữ liệu demo; lần chạy sau tự seed.
- Đảm bảo cổng 4000 và 5173 không bị ứng dụng khác sử dụng.

## Kịch bản demo 10 phút

1. Tổng quan vấn đề và mục tiêu (1 phút).
2. Dashboard: giải thích 4 KPI và tỷ lệ tiến độ (1 phút).
3. Kanban: tìm kiếm/lọc và kéo task từ TODO sang IN_PROGRESS (2 phút).
4. Tạo công việc mới, gán người, ưu tiên và hạn (2 phút).
5. Tạo dự án và thành viên mới (1 phút).
6. Mở schema/API/tests, giải thích kiến trúc (2 phút).
7. Chạy test và kết luận/hướng phát triển (1 phút).

## Phương án dự phòng

- Nếu mạng lỗi, giao diện vẫn chạy vì không phụ thuộc CDN runtime; Google Font tự fallback system font.
- Nếu dữ liệu lỗi, reset file DB để seed lại.
- Nếu Vite không chạy, dùng bản build sau `npm run build` và `npm run preview --prefix client`.
- Chuẩn bị video demo dự phòng và ảnh chụp dashboard/Kanban.

## Checklist production

TLS/reverse proxy; CORS allowlist; authentication/JWT; role authorization; PostgreSQL; secrets qua biến môi trường; backup; logging/monitoring; rate limiting; E2E/load/security tests; CI/CD.
