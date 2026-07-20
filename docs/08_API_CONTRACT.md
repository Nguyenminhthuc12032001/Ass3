# 8. API contract và quy ước lỗi

## Quy ước chung

- Base URL: `http://localhost:4000/api`.
- Content-Type: `application/json`.
- Thành công: 200 cho đọc/cập nhật, 201 cho tạo, 204 cho xóa.
- Lỗi client: 400 dữ liệu sai, 404 không tìm thấy, 409 xung đột duy nhất.
- Lỗi server: 500 với thông báo tổng quát, không lộ stack trace.

## Task endpoints

### GET /tasks

Query tùy chọn: `project`, `assignee`, `priority`, `status`, `q`. Kết quả được sắp xếp HIGH -> MEDIUM -> LOW, sau đó theo hạn.

### POST /tasks

```json
{
  "project_id": 1,
  "assignee_id": 2,
  "title": "Xây trang thanh toán",
  "description": "Desktop và mobile",
  "status": "TODO",
  "priority": "HIGH",
  "due_date": "2026-07-30"
}
```

Validation: title không rỗng; project tồn tại; assignee tồn tại nếu được gán; status/priority thuộc enum.

### PATCH /tasks/:id

Nhận một hoặc nhiều trường. Server merge với bản ghi hiện tại, kiểm tra lại dữ liệu rồi cập nhật `updated_at`.

### DELETE /tasks/:id

Trả 204 nếu xóa thành công; 404 nếu id không tồn tại.

## Project endpoints

`GET /projects`, `POST /projects`, `PATCH /projects/:id`, `DELETE /projects/:id`. Khi xóa project, tất cả task liên quan được xóa theo `ON DELETE CASCADE`.

## Member endpoints

`GET /members`, `POST /members`, `PATCH /members/:id`, `DELETE /members/:id`. Email chuẩn hóa lowercase và phải duy nhất. Khi xóa member, task được giữ và `assignee_id` thành NULL.

## Error response

```json
{ "message": "Trạng thái hoặc mức ưu tiên không hợp lệ" }
```
