---
name: tin-tuc-hang-ngay
description: Tóm lược tin tức hàng ngày/tuần bằng tiếng Việt cho không gian "Tin tức hàng ngày" — nguồn Anh/Việt/Trung, 6 chủ đề (AI, giá dầu, giá vàng, tỷ giá, chiến tranh/hòa bình, chứng khoán Việt Nam), không tin giật gân, không crypto, lưu theo ngày/tuần/tháng/năm với hashtag tra cứu ngược.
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

Chỉ làm 6 chủ đề dưới đây. Thêm/bớt chủ đề hay nguồn tin chỉ khi Tuấn yêu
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
4. **Tỉ giá / Thị trường** — cặp tiền chính và VND, giá quốc tế của vàng, bạc, quặng sắt, đồng, nhôm; chỉ báo biến động VIX và sức mạnh USD. Theo dõi thêm thị trường USD tự do khi khác biệt đáng kể. Dựng mục riêng theo [hướng dẫn nguồn và biểu đồ](references/ti-gia-thi-truong.md).
5. **Chiến tranh và khả năng hòa bình** — diễn biến chiến sự chính
   (Ukraine, Trung Đông) và tiến trình đàm phán/hòa bình, ghi rõ bên nào
   nói gì, không đứng về phe nào, không dùng ngôn từ kích động.
6. **Chứng khoán Việt Nam** — theo dõi VN-Index, chỉ số VN100 và từng doanh nghiệp trong danh mục VN100 có hiệu lực tại ngày lập tin.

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

### Tra cứu chứng khoán Việt Nam

1. **Danh mục theo ngày hiệu lực.** Tìm thông báo HOSE bằng cụm `"danh mục cổ phiếu thành phần" "chỉ số quy mô VNAllshare" [kỳ]`. Mở phụ lục có bảng **VN100**, kiểm tra cả thông báo thay đổi bất thường từ kỳ đó đến ngày lập tin. Chỉ áp dụng thay đổi từ ngày hiệu lực. VN100 kết hợp VN30 và VNMidcap; nếu dùng hai bảng này để đối chiếu, chọn đúng cùng ngày hiệu lực và bỏ các mã dự phòng. Kiểm tra số mã duy nhất với công bố của HOSE. Khi thiếu mã hoặc thiếu phụ lục, ghi ngày của danh mục gần nhất đã kiểm chứng và phần còn thiếu; không tự điền bằng bảng xếp hạng vốn hóa. Ví dụ về cấu trúc tài liệu: [thông báo và phụ lục kỳ tháng 10/2026](https://www.phs.vn/tin-tuc/hose-cap-nhat-danh-muc-co-phieu-thanh-phan-cua-chi-so-quy-mo-vnallshare-ky-thang-102026/6445537).
2. **Toàn thị trường và rổ VN100.** Tra kết quả giao dịch HOSE theo ngày và đúng tên từng chỉ số. Ghi điểm đóng cửa, thay đổi điểm và % so với phiên trước cho VN-Index và VN100. Bổ sung giá trị giao dịch, số mã tăng/giảm/đứng giá và mua bán ròng khối ngoại khi có số liệu; ghi rõ phạm vi HOSE hay riêng VN100, đơn vị và khớp lệnh hay tổng giao dịch. Trước giờ mở cửa hoặc ngày nghỉ dùng phiên đã đóng gần nhất. Khi nêu mã kéo hoặc ghìm chỉ số, tra số điểm đóng góp có nguồn.
3. **Hồ sơ từng doanh nghiệp.** Trong artifact, tạo danh mục tra theo mã, tên và ngành. Mỗi hồ sơ ghi hoạt động chính, trang quan hệ nhà đầu tư (IR), đường dẫn công bố tại sở, thời gian thuộc rổ, báo cáo tài chính gần nhất và các sự kiện có nguồn. Khi mã ra khỏi rổ, kết thúc thời gian theo dõi hiện hành và giữ lịch sử.
4. **Rà soát đủ rổ.** Mỗi lần quét, lấy các công bố mới trên HOSE kể từ lần kiểm tra thành công trước và đối chiếu theo **toàn bộ mã đang có hiệu lực**. Tra tiếp theo cả mã và tên pháp lý tại IR doanh nghiệp; đối với cổ tức, quyền mua và ngày đăng ký cuối cùng, đối chiếu thông báo VSDC. Ví dụ truy vấn: `"HPG" "Hòa Phát" "báo cáo tài chính hợp nhất" [quý/năm]` hoặc `site:vsdc.vn "[mã]" "ngày đăng ký cuối cùng"`. Ưu tiên kết quả kinh doanh, cổ tức, phát hành, dự án trọng yếu, thay đổi quản trị và công bố bất thường. Đọc văn bản gốc; phân biệt kỳ báo cáo, ngày công bố, ngày hiệu lực và kế hoạch với kết quả thực hiện.
5. **Đưa tin và tra lại.** Bản tin sáng nêu diễn biến chỉ số cùng các sự kiện doanh nghiệp đáng chú ý. Mọi sự kiện trọng yếu đã tìm thấy đều được lưu vào hồ sơ mã và liên kết về bản tin ngày qua `#VN100` và thẻ mã; dùng `#VNIndex` cho tin thị trường. Ghi số mã đã rà trên tổng số mã trong rổ, thời điểm và các mã hoặc nguồn còn thiếu để quét tiếp. Chỉ ghi “chưa thấy công bố mới” sau khi kiểm tra thành công. Khi chạy lại, đối chiếu mã, sự kiện và văn bản gốc để tránh bản trùng.

6. **Dựng biểu đồ trong artifact.** Tải chuỗi VN-Index, VN100 và OHLCV cho từng mã trong rổ. Trên trang chủ hiển thị biểu đồ chỉ số và bản đồ nhiệt đúng phạm vi; trong hồ sơ liên kết biểu đồ cổ phiếu với tin theo ngày. Thực hiện theo [hướng dẫn tải dữ liệu, vẽ và kiểm tra trên Muse](references/bieu-do-chung-khoan.md).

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
- **Cuối tuần:** viết tổng kết tuần cho 6 chủ đề.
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
- Không khuyên mua/bán cổ phiếu, vàng, dầu, ngoại tệ; không dự báo giá.
- Không đăng nguyên văn bài báo dài — chỉ tóm lược kèm nguồn.
- Không đưa tin về đời tư, scandal giải trí hay thể thao (ngoài 6 chủ đề §1).
