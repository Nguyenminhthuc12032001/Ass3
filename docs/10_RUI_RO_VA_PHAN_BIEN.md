# 10. Rủi ro, quyết định kỹ thuật và chuẩn bị phản biện

## Risk register

| Rủi ro | Khả năng | Tác động | Giảm thiểu | Chủ sở hữu |
|---|---|---|---|---|
| SQLite nghẽn khi ghi đồng thời lớn | Trung bình | Cao | Chuyển PostgreSQL khi mở rộng | Backend |
| Chưa có xác thực trong MVP | Cao | Cao | JWT/OAuth + RBAC trước production | Full-stack |
| Xóa nhầm dự án cascade task | Thấp | Cao | Xác nhận UI, soft delete/audit log bản sau | Product |
| Kéo thả khó dùng bằng bàn phím | Trung bình | Trung bình | Thêm menu đổi trạng thái/keyboard DnD | Frontend |
| Dữ liệu hạn phụ thuộc múi giờ client | Trung bình | Thấp | Chuẩn hóa UTC và tính server-side | Backend |
| Không có E2E tự động | Trung bình | Trung bình | Playwright/Cypress trong CI | QA |

## Quyết định kỹ thuật quan trọng

- React/Vite: tốc độ phát triển và build nhanh cho SPA.
- Express REST: đơn giản, dễ demo, phù hợp mô hình tài nguyên nhỏ.
- SQLite: không cần dịch vụ ngoài khi chấm; FK/CHECK/UNIQUE đảm bảo dữ liệu.
- better-sqlite3: prepared statement đồng bộ, dễ kiểm thử và transaction seed.
- State cục bộ: đủ cho MVP; Redux/Zustand chỉ cần khi luồng phức tạp hơn.

## Câu hỏi phản biện và trả lời gợi ý

### Vì sao không dùng MongoDB?

Dữ liệu có quan hệ rõ giữa project-member-task và cần cascade, unique, check constraint. SQL làm các ràng buộc này trực tiếp và dễ chứng minh tính toàn vẹn.

### Vì sao SQLite phù hợp?

Phù hợp demo/MVP, cài đặt không phụ thuộc dịch vụ. Thiết kế bảng và API cho phép chuyển PostgreSQL khi cần ghi đồng thời hoặc nhiều instance.

### Bảo mật hiện có gì?

Helmet, prepared statements, validation, giới hạn enum, thông báo lỗi không lộ stack. Authentication, RBAC, rate limit và TLS là yêu cầu production đã được ghi rõ.

### Làm sao tránh dữ liệu sai?

Kiểm tra ở API và constraint ở database: FK cho quan hệ, CHECK cho status/priority, UNIQUE cho email, transaction cho seed.

### Nếu API lỗi sau khi kéo thả?

Phiên bản hiện chỉ cập nhật UI khi nhận phản hồi thành công. Bản production nên thêm rollback/toast lỗi và retry có kiểm soát.

### Hướng mở rộng quan trọng nhất?

Xác thực/RBAC trước, sau đó PostgreSQL, audit log, realtime collaboration và CI/CD với E2E/load test.
