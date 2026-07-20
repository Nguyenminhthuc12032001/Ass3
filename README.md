# TaskFlow - Đồ án cuối khóa SWP492x

Ứng dụng web quản lý dự án và công việc nhóm, xây dựng bằng ReactJS, NodeJS/Express và SQLite.

## Chức năng

- Dashboard thống kê tiến độ theo trạng thái và mức ưu tiên.
- Quản lý dự án, thành viên và công việc; xóa dự án theo cascade và bỏ gán khi xóa thành viên.
- Kanban kéo thả công việc giữa `TODO`, `IN_PROGRESS`, `REVIEW`, `DONE`.
- Tìm kiếm, lọc theo dự án/người phụ trách/mức ưu tiên.
- API REST có kiểm tra enum, khóa ngoại, email trùng, xử lý lỗi và cơ sở dữ liệu mẫu.
- Giao diện responsive, hỗ trợ bàn phím và thông báo thao tác.

## Chạy dự án

Yêu cầu Node.js 20+.

```bash
npm run install:all
npm install
npm run dev
```

Mở `http://localhost:5173`. API chạy tại `http://localhost:4000/api`.

## Kiểm thử và đóng gói

```bash
npm test
npm run build
```

Tài liệu đồ án nằm trong `docs/`; slide bảo vệ nằm trong `output/`.
