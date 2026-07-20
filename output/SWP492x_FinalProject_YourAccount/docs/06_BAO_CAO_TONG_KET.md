# 6. Báo cáo tổng kết đồ án

## Kết quả

TaskFlow đã hoàn thành luồng cốt lõi: hiển thị dashboard, danh sách Kanban, tạo/xóa/cập nhật trạng thái, tìm kiếm, lọc, phân công và lưu SQLite. Sản phẩm sử dụng ReactJS, NodeJS/Express, REST API và thiết kế responsive.

## Sơ đồ hoạt động tổng quan

Người dùng mở ứng dụng -> tải dự án/thành viên/công việc -> xem dashboard hoặc Kanban -> tìm/lọc -> tạo hoặc cập nhật công việc -> API kiểm tra -> SQLite lưu -> giao diện phản ánh dữ liệu mới.

## Đối chiếu sản phẩm bàn giao

- Phân tích nghiệp vụ: `01_PHAN_TICH_NGHIEP_VU.md`.
- Giao diện: mã nguồn `client/` và ứng dụng chạy được.
- CSDL/ERD: `02_THIET_KE_CSDL.md` và schema trong `server/src/db.js`.
- SRS/use case: `03_SRS.md`.
- Kiến trúc/sequence: `04_THIET_KE_KIEN_TRUC.md`.
- Source code: `client/`, `server/`.
- Test: `05_TEST_CASES.md`, `server/test/`, `TEST_RESULTS.txt`.
- Slide: `output/TaskFlow_BaoCaoBaoVe.pptx`.

## Khó khăn và cách xử lý

- Đồng bộ kéo thả và dữ liệu: cập nhật API ngay khi drop, sau đó thay bản ghi trả về trong state.
- Dữ liệu quan hệ nhưng triển khai gọn: dùng SQLite với khóa ngoại và prepared statements.
- Giao diện Kanban trên màn hình nhỏ: giữ kích thước cột dễ đọc và cho phép cuộn ngang.
- Đảm bảo dữ liệu demo: seed transaction chỉ chạy khi bảng dự án trống.

## Ưu điểm

Giao diện nhất quán; luồng chính ngắn; chạy cục bộ đơn giản; API rõ; schema có tính toàn vẹn; có test tự động và tài liệu bám rubric.

## Hạn chế và hướng phát triển

Chưa có xác thực, bình luận, tệp, notification và realtime. Phiên bản sau bổ sung JWT/OAuth, role-based access, PostgreSQL, WebSocket, audit log, CI/CD và kiểm thử E2E.
