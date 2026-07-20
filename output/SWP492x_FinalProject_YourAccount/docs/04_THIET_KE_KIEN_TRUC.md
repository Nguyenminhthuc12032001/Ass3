# 4. Tài liệu thiết kế kiến trúc phần mềm

## Mục tiêu kiến trúc

Ưu tiên tách biệt giao diện, nghiệp vụ HTTP và lưu trữ; dễ chạy khi bảo vệ; dễ thay SQLite bằng PostgreSQL; phản hồi nhanh và cấu trúc đủ rõ để mở rộng xác thực.

```mermaid
flowchart LR
  U[Trình duyệt] -->|HTTP JSON| R[React/Vite]
  R -->|REST /api| E[Express API]
  E --> V[Validation & Error Handling]
  V --> Q[SQL Queries]
  Q --> S[(SQLite)]
```

## Thành phần

- Presentation: React components quản lý state, modal, Kanban, dashboard, responsive CSS.
- API: Express định tuyến tài nguyên, mã trạng thái HTTP, CORS và Helmet.
- Data access: câu lệnh prepared của better-sqlite3, transaction seed, khóa ngoại.
- Database: projects, members, tasks.

## Luồng tạo công việc

```mermaid
sequenceDiagram
  actor User
  participant UI as React UI
  participant API as Express API
  participant DB as SQLite
  User->>UI: Nhập và gửi biểu mẫu
  UI->>API: POST /api/tasks
  API->>API: Kiểm tra title, project_id
  API->>DB: INSERT task
  DB-->>API: id mới
  API-->>UI: 201 + task JSON
  UI-->>User: Thêm thẻ và hiện thông báo
```

## Quyết định thiết kế

- REST thay GraphQL vì mô hình tài nguyên nhỏ và dễ kiểm thử.
- State cục bộ React thay Redux để giảm độ phức tạp MVP.
- Prepared statements giảm rủi ro SQL injection.
- Database constraint là lớp bảo vệ cuối cho status/priority.
- Vite tạo bản production tĩnh; API chạy độc lập để có thể deploy riêng.

## Triển khai

Client build thành `client/dist`; server chạy Node.js trên cổng 4000 và ghi SQLite tại `server/data/taskflow.db`. Môi trường thật đặt reverse proxy/TLS, biến `DB_FILE`, CORS allowlist, sao lưu định kỳ và cơ chế đăng nhập.
