# 5. Kế hoạch và kết quả kiểm thử

## Chiến lược

Kiểm thử tự động tập trung API bằng `node:test` + Supertest với SQLite in-memory. Kiểm thử giao diện thủ công tập trung responsive, biểu mẫu, tìm kiếm và kéo thả.

| ID | Trường hợp | Bước/Dữ liệu | Kết quả mong đợi | Loại |
|---|---|---|---|---|
| TC-01 | Lấy danh sách việc | GET /api/tasks | 200, có dữ liệu mẫu | Auto |
| TC-02 | Thiếu trường bắt buộc | POST body `{}` | 400 và thông báo | Auto |
| TC-03 | CRUD công việc | Tạo -> PATCH DONE -> DELETE | 201 -> DONE -> 204 | Auto |
| TC-04 | Lọc trạng thái | GET `?status=DONE` | Mọi bản ghi status DONE | Auto |
| TC-05 | Tạo từ giao diện | Nhập title, dự án, submit | Modal đóng, thẻ xuất hiện, toast | Manual |
| TC-06 | Kéo thả | Kéo TODO sang REVIEW | Thẻ đổi cột, tải lại vẫn REVIEW | Manual |
| TC-07 | Tìm kiếm | Nhập một phần tiêu đề | Danh sách thu hẹp đúng | Manual |
| TC-08 | Lọc dự án | Chọn dự án | Chỉ còn task của dự án | Manual |
| TC-09 | Responsive | 360, 768, 1440 px | Không mất chức năng; board cuộn ngang | Manual |
| TC-10 | API không tồn tại | PATCH id sai | 404 | Manual/API |

## Kết quả

Bộ test tự động được chạy bằng `npm test`; build production bằng `npm run build`. Kết quả chạy thực tế được ghi trong `docs/TEST_RESULTS.txt` khi đóng gói.

## Rủi ro còn lại

Chưa có kiểm thử tải 10.000 bản ghi, kiểm thử E2E tự động và kiểm thử bảo mật chuyên sâu. Đây là các hạng mục ưu tiên trước khi triển khai sản xuất.
