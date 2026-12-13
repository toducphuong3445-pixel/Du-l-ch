# Hà Nội Travel Planner 🇻🇳

Ứng dụng web tĩnh (HTML / CSS / JavaScript thuần — **miễn phí 100%**, chạy offline hoặc online 24/7 trên **GitHub Pages**) giúp bạn lập lịch trình du lịch Hà Nội, quản lý quán ăn, chỗ thuê xe máy/ô tô/xe khách, khách sạn và dự trù ngân sách.

## Tính năng chính
- **🗺️ Lịch trình tham quan (2N1Đ – 5N4Đ):** Thêm/sửa/xóa điểm đến, sửa tiêu đề từng ngày, tick hoàn thành, mở Google Maps trực tiếp.
- **🍜 Bản đồ Ẩm thực:** Tìm kiếm, lọc theo nhóm món, lưu danh sách muốn ăn (❤️), thêm/sửa/xóa quán ăn & giá món, chèn thẳng vào lịch trình.
- **🛵 Thuê xe máy, Ô tô & Xe khách / Limousine:** Thêm/sửa/xóa đơn vị thuê xe, cập nhật đơn giá và chọn thẳng vào bảng tính ngân sách.
- **🏨 Khách sạn theo phân khúc:** Thêm/sửa/xóa khách sạn & giá phòng theo đêm, tự động nhân `số đêm × số phòng`.
- **💰 Ngân sách, Checklist & Mẹo du lịch:** Tự động tính tổng cả đoàn & chi phí/người, quản lý hành lý và thêm/sửa mẹo du lịch.
- **🐙 Đồng bộ lên GitHub cực dễ:** Sửa trực tiếp trên giao diện → bấm **🐙 GitHub / Sao lưu → 📄 Tải file `data.js` mới** → tải đè lên GitHub là mọi điện thoại & bạn bè đều tự nhận dữ liệu mới!

---

## Cách đưa lên GitHub Pages (Miễn phí, mở 24/7 trên điện thoại)

1. Tạo một repository mới trên [GitHub](https://github.com/new) (ví dụ: `hanoi-travel-planner`), chọn **Public**.
2. Chọn **Add file → Upload files**, kéo thả toàn bộ các file trong thư mục này vào (`index.html`, `styles.css`, `app.js`, `data.js`, `.nojekyll`, `README.md`) rồi bấm **Commit changes**.
3. Vào **Settings → Pages** (bên thanh trái):
   - Ở mục **Build and deployment → Branch**, chọn `main` và `/ (root)` → bấm **Save**.
4. Đợi ~1 phút rồi tải lại trang Settings → Pages, bạn sẽ thấy link web vĩnh viễn dạng:
   `https://<ten-github-cua-ban>.github.io/hanoi-travel-planner/`

---

## Cách chỉnh sửa địa điểm, mục và giá cả sau khi đã lên GitHub

### Cách 1: Sửa trực quan ngay trên Web App (khuyên dùng)
1. Mở link web của bạn, bấm nút **`+ Thêm`** hoặc **`✏️`** / **`🗑️`** ở bất kỳ tab nào (*Lịch trình, Ẩm thực, Thuê xe, Khách sạn, Mẹo du lịch*) để chỉnh địa điểm, giá cả, ghi chú.
2. Sau khi sửa ưng ý, bấm **`🐙 GitHub / Sao lưu`** → **`📄 Tải file data.js mới (dùng cho GitHub)`**.
3. Mở repo trên GitHub → chọn **Add file → Upload files** → kéo thả file `data.js` vừa tải để ghi đè lên file cũ → **Commit changes**.
4. Sau ~1 phút, khi bạn (hoặc bạn bè) mở lại web trên điện thoại, app sẽ tự hiện thông báo **"✨ Phát hiện dữ liệu gốc mới hơn"** → bấm **Cập nhật dữ liệu mới** là xong!

### Cách 2: Sửa trực tiếp file `data.js` trên web GitHub
- Mở file `data.js` trên GitHub → bấm biểu tượng cây bút **Edit** → sửa tên quán, địa chỉ, giá tiền → đổi nhẹ chuỗi `DATA_VERSION` ở dòng trên cùng (ví dụ `"2026-12-15-v2"`) → **Commit changes**.
