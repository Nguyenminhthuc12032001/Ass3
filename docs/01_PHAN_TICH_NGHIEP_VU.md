# 1. Phân tích nghiệp vụ - TaskFlow

## Giới thiệu dự án

TaskFlow là ứng dụng quản lý dự án và công việc dành cho nhóm nhỏ 3-30 người. Hệ thống thay thế việc theo dõi rời rạc qua bảng tính và tin nhắn bằng một nguồn dữ liệu thống nhất, giúp trưởng nhóm nắm tiến độ, thành viên hiểu việc cần làm và tổ chức phát hiện sớm công việc quá hạn.

Mục tiêu kinh doanh: giảm thời gian tổng hợp báo cáo; tăng tính minh bạch về người phụ trách, hạn xử lý và trạng thái; chuẩn hóa quy trình từ giao việc đến hoàn thành.

## Vai trò

- Team Leader: tạo dự án/công việc, phân công, thay đổi trạng thái, theo dõi tiến độ.
- Member: xem công việc, cập nhật trạng thái, tìm kiếm và lọc công việc.
- Administrator (phạm vi mở rộng): quản lý tài khoản và phân quyền.

## Chức năng chính

1. Dashboard: tổng số việc, đang làm, hoàn thành, quá hạn và tỷ lệ tiến độ.
2. Quản lý dự án: tạo và liệt kê dự án.
3. Quản lý công việc: tạo, xem, cập nhật trạng thái, xóa, tìm kiếm và lọc.
4. Kanban: kéo thả công việc qua bốn trạng thái.
5. Quản lý thành viên: xem danh sách và gán người phụ trách.

## Quy tắc nghiệp vụ

- Mỗi công việc thuộc đúng một dự án; một dự án có nhiều công việc.
- Công việc có thể chưa gán hoặc gán cho một thành viên.
- Trạng thái hợp lệ: TODO, IN_PROGRESS, REVIEW, DONE.
- Mức ưu tiên hợp lệ: LOW, MEDIUM, HIGH.
- Tiêu đề công việc và dự án là bắt buộc.
- Xóa dự án sẽ xóa các công việc thuộc dự án; xóa thành viên giữ công việc nhưng bỏ người phụ trách.

## Ngoài phạm vi phiên bản MVP

Đăng nhập OAuth, thông báo email, tệp đính kèm, bình luận thời gian thực và biểu đồ burn-down được dành cho phiên bản tiếp theo.
