# 2. Tài liệu thiết kế cơ sở dữ liệu

## Lựa chọn công nghệ

SQLite được chọn cho MVP vì triển khai đơn giản, dữ liệu có quan hệ rõ ràng và đủ cho nhóm nhỏ. Thiết kế tương thích để chuyển sang PostgreSQL khi mở rộng.

```mermaid
erDiagram
  PROJECTS ||--o{ TASKS : contains
  MEMBERS o|--o{ TASKS : assigned
  PROJECTS { int id PK; text name; text description; text color; datetime created_at }
  MEMBERS { int id PK; text name; text email UK; text role; text avatar }
  TASKS { int id PK; int project_id FK; int assignee_id FK; text title; text description; text status; text priority; date due_date; datetime created_at; datetime updated_at }
```

## Đặc tả bảng

### projects

| Cột | Kiểu | Ràng buộc | Ý nghĩa |
|---|---|---|---|
| id | INTEGER | PK, auto | Định danh dự án |
| name | TEXT | NOT NULL | Tên dự án |
| description | TEXT | DEFAULT '' | Mô tả |
| color | TEXT | DEFAULT #6D5EF5 | Màu nhận diện |
| created_at | TEXT | DEFAULT CURRENT_TIMESTAMP | Ngày tạo |

### members

| Cột | Kiểu | Ràng buộc | Ý nghĩa |
|---|---|---|---|
| id | INTEGER | PK, auto | Định danh thành viên |
| name | TEXT | NOT NULL | Họ tên |
| email | TEXT | NOT NULL, UNIQUE | Email |
| role | TEXT | NOT NULL | Vai trò |
| avatar | TEXT | DEFAULT '' | Chữ đại diện |

### tasks

| Cột | Kiểu | Ràng buộc | Ý nghĩa |
|---|---|---|---|
| id | INTEGER | PK, auto | Định danh công việc |
| project_id | INTEGER | FK, NOT NULL, CASCADE | Dự án |
| assignee_id | INTEGER | FK, nullable, SET NULL | Người phụ trách |
| title | TEXT | NOT NULL | Tiêu đề |
| description | TEXT | DEFAULT '' | Mô tả |
| status | TEXT | CHECK enum | Trạng thái |
| priority | TEXT | CHECK enum | Ưu tiên |
| due_date | TEXT | nullable | Hạn hoàn thành |
| created_at, updated_at | TEXT | timestamp | Dấu thời gian |

Thiết kế đạt 3NF: thông tin dự án và thành viên không lặp trong tasks; các thuộc tính phụ thuộc trực tiếp vào khóa chính.
