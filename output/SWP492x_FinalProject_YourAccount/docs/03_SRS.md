# 3. Software Requirements Specification (SRS)

## 1. Mục đích và phạm vi

Tài liệu mô tả yêu cầu của TaskFlow MVP. Sản phẩm cung cấp giao diện web responsive và API REST cho quản lý dự án/công việc nhóm.

## 2. Yêu cầu chức năng

| ID | Yêu cầu | Tiêu chí chấp nhận |
|---|---|---|
| FR-01 | Xem dashboard | Hiển thị đúng tổng việc, đang làm, hoàn thành, quá hạn |
| FR-02 | Liệt kê công việc | Mỗi thẻ có tiêu đề, dự án, ưu tiên, hạn và người phụ trách |
| FR-03 | Tạo công việc | Bắt buộc tiêu đề và dự án; lưu và xuất hiện ngay |
| FR-04 | Đổi trạng thái | Kéo thả sang cột khác và dữ liệu được cập nhật |
| FR-05 | Xóa công việc | Công việc biến mất và API trả 204 |
| FR-06 | Tìm kiếm | Tìm không phân biệt hoa thường trong tiêu đề/mô tả |
| FR-07 | Lọc dự án | Chỉ hiển thị việc thuộc dự án đã chọn |
| FR-08 | Quản lý dự án | API cho phép liệt kê và tạo dự án |
| FR-09 | Xem thành viên | Danh sách thành viên dùng để phân công |

## 3. Yêu cầu phi chức năng

- NFR-01 Hiệu năng: API danh sách phản hồi dưới 500 ms với 10.000 công việc trên máy triển khai tiêu chuẩn.
- NFR-02 Bảo mật: dùng Helmet, kiểm tra dữ liệu đầu vào, không trả stack trace; TLS ở môi trường thật.
- NFR-03 Khả dụng: giao diện hoạt động từ 360 px, tương phản rõ, điều khiển có nhãn truy cập.
- NFR-04 Tin cậy: khóa ngoại và CHECK bảo vệ tính toàn vẹn; lỗi trả HTTP status phù hợp.
- NFR-05 Bảo trì: tách client/server/database; API JSON; tên và trạng thái nhất quán.
- NFR-06 Tương thích: Chrome, Edge, Firefox hai phiên bản gần nhất; Node.js 20+.

## 4. Use cases

```mermaid
flowchart LR
  L[Team Leader] --> C[Tạo công việc]
  L --> A[Phân công]
  L --> D[Xem dashboard]
  M[Team Member] --> V[Xem và lọc công việc]
  M --> U[Cập nhật trạng thái]
  C --> DB[(TaskFlow)]
  A --> DB
  U --> DB
  V --> DB
  D --> DB
```

## 5. Giao diện API

`GET /api/projects`, `POST /api/projects`, `GET /api/members`, `GET /api/tasks`, `POST /api/tasks`, `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id`, `GET /api/stats`, `GET /api/health`.

## 6. Giả định và hạn chế

MVP dùng một workspace mẫu, chưa có xác thực người dùng. SQLite phù hợp demo và nhóm nhỏ; triển khai nhiều máy chủ cần PostgreSQL. Dữ liệu mẫu được tạo ở lần chạy đầu.
