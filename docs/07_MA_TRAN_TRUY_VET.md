# 7. Ma trận truy vết yêu cầu

Ma trận này chứng minh mỗi yêu cầu quan trọng đều có thành phần triển khai và ca kiểm thử tương ứng.

| Requirement | Mô tả | Thành phần triển khai | Test case | Trạng thái |
|---|---|---|---|---|
| FR-01 | Dashboard tiến độ | React Dashboard, GET /api/stats | TC-01, TC-09 | Đạt |
| FR-02 | Liệt kê Kanban | React Board, GET /api/tasks | TC-01, TC-09 | Đạt |
| FR-03 | Tạo công việc | TaskModal, POST /api/tasks | TC-02, TC-03, TC-05 | Đạt |
| FR-04 | Cập nhật trạng thái | Drag/drop, PATCH /api/tasks/:id | TC-03, TC-06, TC-11 | Đạt |
| FR-05 | Xóa công việc | Task delete action, DELETE endpoint | TC-03 | Đạt |
| FR-06 | Tìm kiếm | Client filter + API q parameter | TC-07 | Đạt |
| FR-07 | Lọc dự án/trạng thái | Select filter + query builder | TC-04, TC-08 | Đạt |
| FR-08 | CRUD dự án | ResourceManager + project endpoints | TC-12 | Đạt |
| FR-09 | CRUD thành viên | ResourceManager + member endpoints | TC-13, TC-14 | Đạt |
| NFR-02 | Bảo mật cơ bản | Helmet, prepared statement, validation | TC-02, TC-11, TC-14 | Đạt MVP |
| NFR-03 | Responsive/accessibility | CSS breakpoints, aria-label | TC-09 | Đạt MVP |
| NFR-04 | Toàn vẹn dữ liệu | FK, CHECK, UNIQUE, cascade/set null | TC-11-TC-14 | Đạt |

## Coverage summary

- 9/9 yêu cầu chức năng có triển khai và kiểm thử.
- 4/6 yêu cầu phi chức năng có kiểm chứng trực tiếp trong MVP.
- Hiệu năng tải lớn và tương thích đa trình duyệt cần đo chuyên sâu trước production.
