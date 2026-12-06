# Biểu đồ chứng khoán cho không gian Tin tức hàng ngày

## Chọn dữ liệu cho từng màn hình

| Màn hình trên Muse | Phạm vi và dữ liệu |
|---|---|
| VN-Index | Vẽ đường đóng cửa hoặc nến ngày từ **chuỗi chỉ số VNINDEX**. Hiển thị đơn vị điểm, ngày đóng phiên và nguồn. |
| Bản đồ nhiệt thị trường | Một ô cho mỗi cổ phiếu thuộc phạm vi VN-Index tại phiên đã chọn. Nếu chỉ xác minh được danh sách cổ phiếu thường trên HOSE, dùng nhãn **Cổ phiếu HOSE**. Nếu chỉ có danh sách VN100, hiển thị **Bản đồ VN100** và số mã có dữ liệu. |
| VN100 | Lấy **chuỗi chỉ số VN100** do nguồn cung cấp. Dùng danh mục thành phần có ngày hiệu lực ở mục Tra cứu chứng khoán của skill để mở hồ sơ từng mã. |
| Hồ sơ doanh nghiệp | Cung cấp biểu đồ OHLCV theo mã, khung xem 1 tháng, 3 tháng, 1 năm (theo lượng dữ liệu có). Dưới biểu đồ là tin và công bố của đúng doanh nghiệp theo ngày. Khi đổi mã, đổi cả biểu đồ và danh sách tin. |

## Cách 1 — Tải tệp cuối ngày từ CafeF

1. Mở [bảng tải MetaStock/AmiBroker](https://cafef.vn/du-lieu/du-lieu-download.chn). Chọn ngày giao dịch gần nhất đã đóng cửa. Trong nhóm **Số liệu giao dịch**, chọn dòng **Index** cho hai chỉ số và dòng **Đã điều chỉnh** hoặc **Chưa điều chỉnh** cho cổ phiếu. Lần đầu lấy **Upto** (lịch sử). Các lần sau lấy **EOD** từng phiên kể từ ngày cập nhật thành công; nếu có khoảng trống hoặc nguồn điều chỉnh lại lịch sử thì tải lại Upto tương ứng. Giữ URL thực của từng tệp và ngày của dòng. Các cột **Số liệu cung cầu** phục vụ mục đích khác.
2. Tải qua liên kết ZIP của chính dòng đó (máy chủ hoặc tiến trình thu thập của Muse nếu trình duyệt bị chặn CORS). Ví dụ liên kết nguồn đã niêm yết cho phiên 04/12/2026: [Index EOD](https://cafef1.mediacdn.vn/data/ami_data/20261204/CafeF.Index.04122026.zip) và [giá chưa điều chỉnh EOD](https://cafef1.mediacdn.vn/data/ami_data/20261204/CafeF.SolieuGD.Raw.04122026.zip). Khi đổi ngày, lấy liên kết mới từ trang tải. Kiểm tra tệp mở được như ZIP, xem tên bảng bên trong và chọn bảng INDEX hoặc HSX/HOSE đúng sàn. Trang tải công khai; đối chiếu điều kiện sử dụng của nhà cung cấp theo phạm vi hiển thị, nhất là khi mở artifact ra công chúng.
3. Giải nén và chuyển bảng CSV/TXT thành JSON với [công cụ đọc CafeF](../scripts/cafef-bars.mjs) (Node.js 18+, không có gói phụ thuộc). Mẫu lệnh bên dưới chạy từ thư mục skill; thay đường dẫn bằng tệp vừa giải nén. Tham số cuối là hệ số đổi sang đơn vị hiển thị: 1 cho điểm chỉ số; cho cổ phiếu, kiểm tra một giá đóng cửa cùng phiên với HOSE trước khi chọn 1 (đồng) hoặc 1000 (nghìn đồng). Ghi đơn vị đã xác nhận vào dữ liệu hiển thị.

```sh
node scripts/cafef-bars.mjs index.csv VNINDEX,VN100 1 > indices.json
node scripts/cafef-bars.mjs hsx.csv HPG,FPT,VCB 1000 > stocks.json
```

   Lệnh thứ hai minh họa ba mã và giả định đầu vào là nghìn đồng. Khi vận hành, truyền danh sách **toàn bộ mã hiện hành** phân cách bằng dấu phẩy. Để làm bản đồ thị trường, chạy với danh sách thuộc phạm vi rộng tương ứng. Kết quả gồm `bars` (mã, ngày, OHLC, khối lượng) và `missingSymbols` (mã không có trong tệp). Ngoài kiểm tra này, đối chiếu ngày cuối của **từng** mã với phiên cần hiển thị. Nếu thiếu VN100 trong tệp Index, chuyển riêng chuỗi đó sang cách 2 hoặc cách 3.
4. Lưu dữ liệu đã kiểm tra trong không gian, kèm nguồn, ngày lấy, đơn vị và trạng thái điều chỉnh. Tách các chuỗi theo nguồn và cơ sở điều chỉnh. Cập nhật theo mã + phiên; chỉ thay bản đang hiển thị sau khi đọc và kiểm tra thành công. Ngày nghỉ giữ phiên gần nhất và ghi ngày. Khi có chia tách hoặc cổ tức, làm mới phần lịch sử đã điều chỉnh từ cùng nguồn.

## Cách 2 — API có tài liệu chính thức

DNSE LightSpeed cung cấp lịch sử OHLC cho cổ phiếu và chỉ số. Gọi từ máy chủ bằng thông tin xác thực đã cấu hình. Bảng dưới ghi tham số truy vấn; hai mốc thời gian là Unix **giây**. Kiểm tra chuỗi thực sự được trả về cho mỗi mã, đúng kỳ, đơn vị và phạm vi quyền hiển thị của gói. [Tài liệu OHLC](https://developers.dnse.com.vn/docs/dnse/get-ohlc-history/) · [Xác thực và ký yêu cầu](https://developers.dnse.com.vn/docs/guide/intro/authentication/)

| HTTP GET | Tham số |
|---|---|
| `https://openapi.dnse.com.vn/price/ohlc` | `symbol=VNINDEX&type=INDEX&resolution=1D&from=<từ>&to=<đến>` |
| cùng đường dẫn | `symbol=VN100&type=INDEX&resolution=1D&from=<từ>&to=<đến>` |
| cùng đường dẫn | `symbol=HPG&type=STOCK&resolution=1D&from=<từ>&to=<đến>` (thay HPG bằng mã trong rổ) |

Lấy danh sách từ HOSE theo ngày hiệu lực và đối chiếu `/market/instruments?indexName=VN100` cho rổ hiện tại. Chia lô, lưu lịch sử đã có và chỉ cập nhật phiên còn thiếu. Khi gặp giới hạn, chờ theo chỉ dẫn của dịch vụ rồi tiếp tục lô chưa xong. Chỉ gửi sang giao diện các trường dữ liệu được phép hiển thị. [Danh mục mã](https://developers.dnse.com.vn/docs/dnse/get-instruments/) · [Hạn mức](https://developers.dnse.com.vn/docs/guide/ratelimits/)

## Vẽ bằng Apache ECharts

Dùng thư viện mã nguồn mở [Apache ECharts](https://github.com/apache/echarts). Lọc theo mã, xếp ngày tăng dần. Với biểu đồ đường, dùng close; với nến, thứ tự ECharts là **mở, đóng, thấp, cao**. Có thể thêm thanh khối lượng theo cùng trục ngày cho cổ phiếu. Ví dụ dưới đây nhận `bars` từ bộ đọc, `symbol` từ hồ sơ đang mở và `chart` là biểu đồ ECharts đã khởi tạo.

```js
const series = bars.filter(bar => bar.symbol === symbol);
chart.setOption({
  xAxis: { type: 'category', data: series.map(bar => bar.date) },
  yAxis: { type: 'value', scale: true },
  tooltip: { trigger: 'axis' },
  series: [{ type: 'candlestick', data: series.map(b => [b.open, b.close, b.low, b.high]) }]
}, { notMerge: true });
```

- **Bản đồ nhiệt.** Dùng `series.type = 'treemap'`, nhóm theo ngành; mỗi lá giữ mã, tên, diện tích và % biến động. Mặc định các ô cùng diện tích và ghi chú “mỗi ô một cổ phiếu”. Nếu chọn diện tích theo vốn hóa, cần vốn hóa cùng phiên, hoặc giá chưa điều chỉnh (VND) nhân số cổ phiếu lưu hành có hiệu lực tại phiên đó. Nêu số mã thiếu vốn hóa; cung cấp chế độ ô đều để tra đủ rổ.
- **Màu và chú giải.** Dùng `100 × (đóng cửa / giá tham chiếu cùng phiên − 1)` khi có giá tham chiếu hợp lệ. Nếu chỉ có chuỗi đã điều chỉnh, dùng mức thay đổi so với phiên trước trên cùng cơ sở và ghi rõ cách tính cho toàn bản đồ. Xanh tăng, đỏ giảm, vàng đứng giá, xám thiếu hoặc ngừng giao dịch; ghi cả dấu và % trong thông tin chi tiết. Hiện số mã đủ dữ liệu trên tổng số mã. Khi người đọc bấm ô, mở chart và tin của cùng mã.
- **Tin trên biểu đồ.** Gắn tin với thời điểm công bố, đưa tin sau giờ đóng cửa hoặc ngày nghỉ vào chú thích ghi rõ giờ/ngày gốc. Không tự quy biến động cho một tin chỉ vì chúng xuất hiện gần nhau. Tải biểu đồ khi mở hồ sơ để trang chủ không phải dựng đồng thời 100 biểu đồ.

## Cách 3 — Biểu đồ có sẵn khi thiếu dữ liệu hoặc không chạy được mã

Dùng trang chính thức theo mã: [VN-Index](https://vn.tradingview.com/symbols/HOSE-VNINDEX/), [VN100](https://vn.tradingview.com/symbols/HOSE-VN100/), [HPG](https://vn.tradingview.com/symbols/HOSE-HPG/). Nếu Muse hỗ trợ nhúng, thử bộ tạo **Advanced Chart** với `HOSE:VNINDEX`, `HOSE:VN100` hoặc `HOSE:<mã>`. Kiểm tra trên artifact rằng widget hiển thị đúng mã và giữ ghi nguồn. Khi widget báo hạn chế hoặc Muse chặn iframe/script, hiển thị liên kết mở biểu đồ và ngày dữ liệu gần nhất. Quyền nhúng widget và quyền lấy dữ liệu thô là hai cơ chế riêng. [Bộ tạo widget](https://www.tradingview.com/widget-docs/widgets/charts/advanced-chart/) · [Phạm vi dữ liệu widget](https://www.tradingview.com/widget-docs/faq/data/)

## Kiểm tra trên Muse

Mở VNINDEX, VN100 và một hồ sơ như HPG. So sánh giá/điểm, ngày, đơn vị với nguồn ở hai phiên liên tiếp; chuyển mã rồi kiểm tra tin đi kèm. Thử cuối tuần, một mã thiếu và một lần cập nhật lại cùng ngày. Trên trang tổng quan kiểm tra mẫu số bao phủ, chú giải và phạm vi HOSE/VN100; bấm một ô để trở về đúng doanh nghiệp. Chỉ ghi “đủ rổ” khi mọi mã đúng kỳ đều có dữ liệu cho phiên hiển thị.
