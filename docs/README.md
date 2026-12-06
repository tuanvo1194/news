# Tin tức hàng ngày — Bản live thử (GitHub Pages, 0 đồng)

Bản tĩnh công khai của không gian "Tin tức hàng ngày" trong Muse: chỉ đọc dữ
liệu đã xuất từ không gian, không sửa gì trong đó. HTML/CSS/JS thuần, không
cần build step, đường dẫn tương đối — chạy được trên GitHub Pages.

## Cách đăng lên GitHub Pages (Mèo chính lo)

1. Repo `tuanvo1194/news` (public) đã có sẵn, chứa cả skill lẫn bản live.
   Copy toàn bộ thư mục `site/` vào thư mục `docs/` của repo (file
   `index.html` nằm ở `docs/index.html`).
2. Commit + push lên nhánh `main` (qua pull request, Tuấn gộp).
3. Vào Settings → Pages → Source: Deploy from a branch → Branch `main`,
   thư mục `/docs` → Save. Vài phút sau trang mở được ở
   `https://tuanvo1194.github.io/news/`.
4. Mỗi lần có dữ liệu mới: Mèo xuất dữ liệu mới từ không gian, ghi đè các
   file trong `docs/data/`, commit + push — Pages tự cập nhật.

## Ai sửa cái gì (Tuấn chốt 06/12/2026)

- **Giao diện (`index.html`, `styles.css`, `app.js`): Cú góp ý qua pull
  request**, Tuấn gộp, Pages tự cập nhật.
- **Dữ liệu (`data/`): Mèo cập nhật, Cú không sửa.** Các file JSON này là bản
  xuất thô từ không gian Tin tức hàng ngày trong Muse.

## Cấu trúc

```text
docs/
├── index.html          # giao diện: Tin tức / Chứng khoán / Lưu trữ
├── styles.css          # bố cục báo buổi sáng, responsive
├── app.js              # tải JSON, lọc tin, vẽ biểu đồ ECharts
└── data/               # DỮ LIỆU — Mèo cập nhật, Cú không sửa
    ├── status.json     # tổng số tin, ngày mới nhất
    ├── archive.json    # các ngày đã có
    ├── hashtags.json   # hashtag và số tin
    ├── day-2026-12-05.json   # bản tin ngày 05/12/2026 (18 tin + bảng giá)
    ├── day-2026-12-06.json   # bản tin ngày 06/12/2026 (20 tin + bảng giá)
    ├── stocks-hpg.json       # HPG, 130 phiên 02/06–04/12/2026
    ├── stocks-vnindex.json   # VN-Index, 130 phiên
    └── stocks-vn100.json     # VN100, 130 phiên
```

## Dữ liệu hiện có (xuất ngày 06/12/2026)

- Tin: 2 ngày (05/12: 18 tin, 06/12: 20 tin), tổng 38 tin, 5 chủ đề
  (AI, giá dầu, giá vàng, tỷ giá, chiến tranh & hòa bình). Bản tin 06/12
  được quét trước khi có chủ đề chứng khoán nên **chưa có tin chứng khoán** —
  tin chứng khoán sẽ có từ bản tin sáng 07/12/2026.
- Bảng giá ngày 06/12: Brent 91,63; WTI 83,15 USD/thùng; vàng thế giới
  3.794,5 USD/ounce; SJC 134–138 triệu đ/lượng; USD 25.900/26.280 đồng;
  VN-Index 1.659,55 điểm; VN100 1.685,27 điểm.
- Giá cổ phiếu: HPG chốt 04/12/2026 ở 20,00 nghìn đồng; VN-Index 1.659,55
  điểm; VN100 1.685,27 điểm. Nguồn: VNDirect (dchart).

## Quy tắc tin dưới biểu đồ (Tuấn chốt 06/12/2026)

Khi chọn một mã, tin hiển thị chỉ gồm: tin về chính mã đó, tin về ngành của
mã tại Việt Nam, tin xuất nhập khẩu của ngành đó, và tin VN-Index nói chung.
Không hiện tin chung mọi chủ đề. Với dữ liệu hiện có (chưa có tin chứng
khoán), mục này hiện trống và ghi rõ lý do.

## Chưa có trong bản thử này

- Bản đồ nhiệt VN100 (cần dữ liệu đủ 100 mã — mới xuất 3 mã HPG/VN-Index/VN100).
- Tổng kết tuần (không gian chưa xuất qua action chỉ-đọc trong đợt này).
- Tìm kiếm toàn văn: đã làm dạng đơn giản (lọc theo tiêu đề/tóm tắt/số liệu).
- Tự cập nhật: bản tĩnh không tự quét tin mới — phải xuất dữ liệu mới và
  push lại (xem "Cách đăng" ở trên).
