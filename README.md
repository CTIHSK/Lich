# Lịch giảng dạy CTI HSK – bản thử nghiệm

Web tự sinh lịch giảng dạy từ Google Sheet "Lịch giảng dạy – dữ liệu thử".

- `index.html`, `app.js`, `data.js` (lộ trình), `live.js` (đăng nhập + lưu qua Apps Script)
- `config.js`: dán link Web app của Apps Script (kết thúc bằng `/exec`)
- `apps-script/Code.gs`: mã dán vào Tiện ích mở rộng > Apps Script của Sheet dữ liệu

Giáo viên đăng nhập bằng họ tên + email trong Danh sách GV của Sổ tay, chỉ nhận lịch và công của chính mình (Apps Script lọc trước khi trả). Trợ giảng chọn tên. Điều tiết dùng tài khoản ở trang "TaiKhoan".
