# Tỉ giá / Thị trường

Tạo một mục cùng tên trên thanh điều hướng của không gian. Khi mở, người đọc thấy ba bảng dưới đây; chọn một dòng để xem lịch sử, nguồn và tin liên quan. Dùng chung dữ liệu vàng với mục Giá vàng và giữ liên kết sang giá SJC trong nước.

## Ngoại tệ và VND

- Bảng quốc tế mặc định gồm EUR/USD, GBP/USD, USD/JPY, USD/CNY. Bảng Việt Nam gồm USD, EUR, CNY, JPY và GBP so với VND. Viết rõ “VND cho 1 đơn vị ngoại tệ”. Với USD/VND tách tỷ giá trung tâm NHNN, giá mua chuyển khoản và giá bán của ngân hàng. So sánh đúng cùng loại giá. Nhãn diễn giải ví dụ: USD/VND tăng nghĩa là cần nhiều VND hơn để mua một USD.
- Ưu tiên [cổng dữ liệu NHNN](https://data.sbv.gov.vn/) và [bảng Vietcombank](https://www.vietcombank.com.vn/To-chuc/Trang-chu-DCTC/KHTC---Ti-gia---DCTC). Ghi riêng nguồn và thời điểm nếu bổ sung tỷ giá thị trường tự do theo skill.
- Với cặp quốc tế, tải CSV/XML hoặc lịch sử từ [ECB](https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html). ECB yết số đơn vị tiền trên một EUR. Với cùng ngày, tính A/B = (B trên EUR) / (A trên EUR), đặt EUR trên EUR bằng 1. Ghi “tham chiếu ECB” và đánh dấu tỷ giá tính chéo. Tránh ghép báo giá khác ngày hoặc trộn tỷ giá ngân hàng bán với tỷ giá tham chiếu.

## Giá kim loại toàn cầu

| Nhãn hiển thị | Chuỗi ưu tiên | Đơn vị |
|---|---|---|
| Vàng | LBMA Gold Price PM tại London | USD/ounce troy |
| Bạc | LBMA Silver Price tại London | USD/ounce troy |
| Quặng sắt | Giá thanh toán hợp đồng Iron Ore CFR China (Platts) trên CME, kỳ hạn gần còn giao dịch. Ghi tháng hợp đồng và quy cách hàm lượng Fe theo hợp đồng | USD/tấn khô |
| Đồng | LME Copper, Official Cash Seller & Settlement | USD/tấn |
| Nhôm | LME Aluminium, Official Cash Seller & Settlement | USD/tấn |

Dùng giá quặng sắt làm mốc nguyên liệu. Ghi rõ “quặng sắt” để người đọc phân biệt với giá thép thành phẩm, HRC hoặc giá bán tại Việt Nam. Đối với hợp đồng kỳ hạn, so sánh hai phiên của cùng tháng hợp đồng và đánh dấu khi chuyển tháng. Mở liên kết của từng dòng đến công bố gốc. [Vàng và bạc LBMA](https://www.lbma.org.uk/prices-and-data/lbma-precious-metal-prices) · [Giá chính thức LME](https://www.lme.com/en/Market-data/Reports-and-data/LME-Official-Prices) · [Quy cách hợp đồng quặng sắt CME](https://www.cmegroup.com/markets/metals/ferrous/iron-ore-62pct-fe-cfr-china-tsi-swap-futures/contractSpecs.html)

Khi nguồn ngày cần giấy phép mà không gian chưa có quyền hiển thị, giữ liên kết nguồn và dùng [World Bank Pink Sheet](https://www.worldbank.org/en/research/commodity-markets) cho biểu đồ **bình quân tháng**. Mở bảng Historical Data (Monthly), tìm Gold, Silver, Iron ore, Copper và Aluminum; đọc đơn vị và quy cách trong tệp. Tách chuỗi tháng khỏi chuỗi ngày, so với tháng trước và ghi tháng quan sát ở ngay cạnh giá. Kiểm tra điều kiện hiển thị của từng nhà cung cấp trước khi đưa lên Pages công khai.

## Hai chỉ báo tham khảo của Mỹ

- **VIX (Cboe)** đo biến động kỳ vọng 30 ngày của S&P 500, suy ra từ giá quyền chọn SPX, biểu thị theo mức năm hóa. Hiển thị mức đóng cửa và thay đổi theo **điểm VIX**. Ví dụ minh họa: 18 lên 20 là tăng 2 điểm. Chỉ số cao hơn phản ánh kỳ vọng dao động lớn hơn theo cả hai chiều. Dùng liên kết CSV Daily Prices trên [Cboe VIX Historical Data](https://www.cboe.com/tradable-products/vix/vix-historical-data/) hoặc liên kết nguồn nếu quyền hiển thị hạn chế.
- **DXY (ICE U.S. Dollar Index)** theo dõi USD so với rổ sáu đồng tiền. Hiển thị mức chỉ số và % đổi theo phiên. Để có góc nhìn rộng hơn hoặc khi chưa có nguồn DXY phù hợp, vẽ chuỗi riêng mang tên **USD theo trọng số thương mại của Fed**, mã DTWEXBGS. Hai chuỗi có rổ và thang đo riêng. [Phương pháp ICE](https://www.ice.com/publicdocs/data/ICE_FX_Indexes_Methodology.pdf) · [Chuỗi Fed trên FRED](https://fred.stlouisfed.org/series/DTWEXBGS) · [CSV của Fed qua FRED](https://fred.stlouisfed.org/graph/fredgraph.csv?id=DTWEXBGS)

## Hiển thị và kiểm tra

Mỗi dòng có mã chuỗi, giá, đơn vị, ngày/giờ của nguồn, thay đổi so với quan sát hợp lệ trước và liên kết gốc. Ghi rõ tỷ giá tham chiếu, giá ngân hàng, giá chuẩn, giá hợp đồng hay bình quân tháng. Tách ngày số liệu với thời điểm Mèo cập nhật. Khi các thị trường nghỉ khác nhau, giữ ngày riêng cho từng dòng. Nếu nguồn lỗi, giữ số đã kiểm tra kèm ngày hoặc ghi “chưa có dữ liệu”; bỏ qua giá trị thiếu khi tính thay đổi.

Khi triển khai GitHub Pages, cập nhật dữ liệu ở bước dựng trang nếu nguồn cho phép. Chỉ xuất dữ liệu đã được phép hiển thị vào tệp tĩnh; giữ khóa dịch vụ ở phía tạo dữ liệu. Kiểm tra từ thanh điều hướng đến một cặp VND, một kim loại và VIX; thử ngày nghỉ, nguồn lỗi và chuyển tháng hợp đồng sắt. Bản tin chỉ cần liên kết đến mục này khi có biến động đáng chú ý.
