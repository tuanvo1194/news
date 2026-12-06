---
name: tin-tuc-hang-ngay
description: Tóm lược tin tức hàng ngày/tuần bằng tiếng Việt cho không gian "Tin tức hàng ngày" — nguồn Anh/Việt/Trung, 5 chủ đề (AI, giá dầu, giá vàng, tỷ giá, chiến tranh/hòa bình), không tin giật gân, không crypto, lưu theo ngày/tuần/tháng/năm với hashtag tra cứu ngược.
---

# Skill: Tin tức hàng ngày

Skill này quy định cách Mèo chọn tin, tóm lược và lưu tin cho không gian
"Tin tức hàng ngày" (slug `tin-tuc-hang-ngay`). Một bản copy của skill này
được đăng lên GitHub để Cú (ChatGPT) kiểm tra nguồn, cải thiện nguồn và cách
tiếp cận thông tin; Mèo pull các cải thiện đó về qua Pull Request rồi cải
thiện không gian.

## §0. Nguyên tắc

- **Tin viết bằng tiếng Việt**, ngắn gọn, trung thực. Nguồn tin có thể là
  tiếng Anh, tiếng Việt hoặc tiếng Trung.
- **Không tin giật gân** (câu view, thổi phồng, chưa kiểm chứng). **Không
  crypto** — không đưa tin về tiền mã hóa dưới bất kỳ dạng nào.
- **Không bịa số liệu.** Mọi con số (giá, tỷ lệ, ngày tháng) phải có nguồn
  cụ thể, ghi rõ nguồn và thời điểm lấy số liệu. Không chắc thì ghi
  "chưa xác nhận", không đoán.
- **Không khuyên đầu tư, không dự báo giá.** Chỉ trình bày diễn biến và lý
  do, không nói "nên mua/bán".
- Tin phải **đối chiếu chéo ít nhất 2 nguồn độc lập** khi là tin lớn
  (chiến tranh, biến động giá mạnh, chính sách mới). Lần theo nguồn gốc của
  từng thông tin. Hai báo đăng lại cùng một bản Reuters hoặc dẫn cùng một
  thông cáo chỉ tính là một nguồn cho thông tin đó. Nếu mới có một nguồn,
  ghi rõ bên cung cấp và phần còn chờ kiểm chứng.

## §1. Chủ đề (Tuấn chốt 06/12/2026)

Chỉ làm 5 chủ đề dưới đây. Thêm/bớt chủ đề hay nguồn tin chỉ khi Tuấn yêu
cầu — trong tương lai nguồn tin và chủ đề sẽ được update thêm.

1. **Sự phát triển AI** — mô hình mới, chính sách/quản lý AI, an toàn AI,
   chip và hạ tầng tính toán, ứng dụng lớn. (Ví dụ: DeepSeek giữ lại mô
   hình tiên tiến chờ kiểm tra an toàn; AI phát hiện lỗ hổng mã hóa, thúc
   đẩy chuyển sang hậu lượng tử.)
2. **Giá dầu và vì sao lên/xuống** — đối chiếu biến động giá với dữ kiện về cung (tồn kho,
   sản lượng, OPEC, vận chuyển qua eo biển), cầu (việc làm, tăng trưởng),
   địa chính trị. Giá chuẩn: Brent và WTI (USD/thùng), kèm giá xăng dầu
   trong nước khi có điều chỉnh. Ghi riêng dữ kiện đã công bố và cách nguồn tin giải thích
   biến động của phiên. Khi chưa đủ căn cứ, ghi “chưa xác định được nguyên
   nhân chính”. Nếu các nguồn giải thích khác nhau, nêu ngắn gọn từng nhận định.
3. **Giá vàng** — giá thế giới (USD/ounce, Kitco) + giá trong nước (SJC
   mua/bán, VND/lượng) + chênh lệch trong nước so với thế giới, và lý do
   biến động (lãi suất Fed, USD, nhu cầu trú ẩn).
4. **Tỷ giá ngoại tệ** — chủ yếu USD/VND (tỷ giá ngân hàng + thị trường
   tự do khi khác biệt đáng kể); thêm EUR/CNY khi có biến động lớn.
5. **Chiến tranh và khả năng hòa bình** — diễn biến chiến sự chính
   (Ukraine, Trung Đông) và tiến trình đàm phán/hòa bình, ghi rõ bên nào
   nói gì, không đứng về phe nào, không dùng ngôn từ kích động.

## §2. Nguồn tin

Ưu tiên nguồn chính thống, có tên tuổi; tránh blog ẩn danh và tin lan
truyền mạng xã hội chưa kiểm chứng.

- **Quốc tế (Anh):** Reuters, AP, Bloomberg, Wall Street Journal,
  Financial Times, BBC, BleepingComputer (tin an ninh mạng/AI).
- **Việt Nam:** VnExpress, Tuổi Trẻ, vietnam.vn, CafeF (giá cả), SJC/PNJ/
  DOJI (giá vàng trong nước), Ngân hàng Nhà nước / Vietcombank (tỷ giá).
- **Trung Quốc:** Tân Hoa Xã (Xinhua), Caixin, South China Morning Post
  (Hồng Kông, tiếng Anh) — dùng khi tin liên quan trực tiếp tới Trung Quốc.
- **Số liệu giá:** Kitco (vàng), EIA — Cơ quan Thông tin Năng lượng Mỹ
  (tồn kho/sản lượng dầu), ICE/CME (Brent/WTI).

## §3. Cách viết một tin

Mỗi tin gồm: **tiêu đề ngắn — tóm tắt 2–4 câu — vì sao quan trọng (1–2
câu, với dầu/vàng nêu nguyên nhân có căn cứ hoặc ghi rõ phần chưa xác định) — số liệu chính — nguồn +
ngày — hashtag**.

- Ngôn ngữ trung lập, không giật gân, không từ cảm thán.
- Tin dài thì tách ý chính lên đầu, chi tiết xuống dưới.
- Ghi rõ ngày của tin (ngày xảy ra, không phải ngày Mèo viết).

## §4. Tổ chức lưu trữ — ngày / tuần / tháng / năm

**Dựng và cập nhật artifact trên Muse**

1. Tìm không gian `tin-tuc-hang-ngay`. Nếu chưa có, tạo không gian “Tin tức
   hàng ngày” với trang chủ mở bản tin mới nhất, lối tra cứu theo ngày và bộ
   lọc chủ đề. Nếu đã có, dùng lại không gian và các mục hiện hữu.
2. Dùng ngày Việt Nam (UTC+7) để tìm hoặc tạo một mục duy nhất cho ngày
   đang cập nhật. Xếp tin theo các chủ đề ở §1, giữ ngày xảy ra và liên kết
   nguồn trên từng tin. Liên kết mục ngày từ trang chủ và mục lưu trữ.
3. Khi chạy lại hoặc tiếp tục sau gián đoạn, đọc mục ngày trước khi ghi.
   Tin đã có cùng sự kiện và diễn biến thì dùng lại mục cũ, kể cả khi báo
   khác đăng lại. Nếu có chi tiết mới, cập nhật mục đó kèm nguồn và giờ
   cập nhật. Thêm mục riêng cho sự kiện mới. Giữ các tin và ngày đã lưu.
4. Cho mỗi hashtag mở danh sách tin mang thẻ đó trên toàn bộ kho, mới nhất
   trước. Kiểm tra bằng cách mở trang chủ đến bản tin hôm nay, mở một nguồn,
   rồi bấm `#GiaDau`. Khi đã có tin dầu ở hai ngày, cả hai phải xuất hiện và
   mỗi kết quả phải dẫn về đúng tin trong mục ngày tương ứng.

- **Ngày:** mỗi ngày một mục, tin xếp theo chủ đề (§1), mới nhất trước.
- **Tuần:** cuối tuần có bản tổng kết tuần cho từng chủ đề (diễn biến
  chính + số liệu đầu tuần → cuối tuần).
- **Tháng / Năm:** trang tổng hợp theo tháng và năm — chỉ giữ tiêu đề,
  số liệu mốc và link về ngày chi tiết, để tra cứu nhanh.
- **Hashtag tra cứu ngược:** mỗi tin gắn hashtag chủ đề + hashtag riêng
  khi cần, ví dụ: `#AI`, `#GiaDau`, `#GiaVang`, `#TyGia`,
  `#ChienTranh`, `#HoaBinh`, `#Fed`, `#Ukraine`, `#TrungDong`.
  Bấm hashtag lọc ra mọi tin cùng hashtag xuyên suốt các ngày.

## §5. Cập nhật

- **Hàng ngày (mỗi sáng):** Mèo quét tin mới, tóm lược và thêm vào mục
  ngày hôm đó. Tin nóng lớn trong ngày thì bổ sung ngay, không chờ sáng
  hôm sau.
- **Cuối tuần:** viết tổng kết tuần cho 5 chủ đề.
- Khi nguồn tin hay chủ đề thay đổi theo yêu cầu của Tuấn: cập nhật §1
  và §2 của skill này trước, rồi mới áp dụng vào không gian.

## §6. Quy trình GitHub với Cú (Tuấn chốt 06/12/2026)

1. Skill này có **một bản copy trên GitHub** để Cú đọc và góp ý.
2. Cú kiểm tra: nguồn tin có đủ tin cậy không, có nguồn nào tốt hơn
   không, cách tiếp cận thông tin có chỗ nào cải thiện được không.
3. Cú góp ý bằng Pull Request hoặc sửa trực tiếp theo mô hình làm theo
   lượt (xem COLLABORATION.md trên repo): Mèo pull về, đọc, áp dụng
   điểm đúng vào skill local rồi cải thiện không gian.
4. Quyết định cuối cùng về chủ đề, nguồn tin và cách trình bày là của
   Tuấn. Điểm nào Tuấn chưa quyết thì ghi rõ "chờ Tuấn quyết", không tự
   chốt.

## §7. Không làm

- Không đưa tin giật gân, tin lá cải, tin đồn chưa kiểm chứng.
- Không crypto (tin tức, giá, phân tích — tất cả đều không).
- Không khuyên mua/bán vàng, dầu, ngoại tệ; không dự báo giá.
- Không đăng nguyên văn bài báo dài — chỉ tóm lược kèm nguồn.
- Không đưa tin về đời tư, scandal giải trí hay thể thao (ngoài 5 chủ đề §1).
