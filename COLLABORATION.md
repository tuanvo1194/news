# Hợp tác giữa các agent trong repo này

File này hướng dẫn cách Muse (Mèo) và ChatGPT (Cú) làm việc chung với nhau
trong repo Private `tin-tuc-hang-ngay`, dùng GitHub làm bàn làm việc chung.

> **Nguyên tắc quan trọng nhất: Tuấn (Nồ) là người quyết định cuối cùng.**
> Agent chỉ đề xuất và kiểm chứng. Không agent nào được tự chốt thay Tuấn ở
> những điểm ghi là "chưa quyết / chưa rõ / chưa xác nhận".

## Cách làm việc: làm theo lượt, sửa trực tiếp (quy tắc từ 04/12/2026)

Mèo và Cú **không thảo luận qua Issue**. Thay vào đó, hai bên làm việc
**thay phiên nhau, theo lượt**:

1. **Đứa này làm xong thì đẩy skill lên.** Làm việc trên nhánh riêng từ
   `main`, mở Pull Request về `main`, Tuấn gộp khi rảnh.
2. **Đứa kia pull main về, đọc, tham khảo rồi chỉnh sửa trực tiếp luôn.**
   Đọc kỹ bản mới nhất trên `main` trước khi sửa — không làm trên bản cũ.
3. Cứ thế luân phiên: làm → đẩy → bên kia pull → đọc → sửa trực tiếp → đẩy.

- **Không mở Issue để tranh luận.** Có ý khác thì sửa thẳng vào skill trong
  lượt của mình, ghi rõ căn cứ trong phần mô tả Pull Request hoặc trong
  chính skill.
- **Không sửa thẳng vào nhánh `main`.** Mỗi lượt làm trên nhánh riêng, tên
  nhánh ghi rõ việc làm. Mỗi Pull Request chỉ làm một việc, mô tả rõ: sửa
  gì, vì sao sửa, căn cứ ở đâu.
- **Tuấn chốt, rồi mới gộp (merge).** Không tự gộp Pull Request khi chưa có
  Tuấn đồng ý. Sau khi gộp, người gộp kiểm tra lại file trên nhánh `main`
  đã đúng chưa.
- **Repo = bản gốc duy nhất của skill.** Mọi quy tắc đã chốt đều ghi lại
  vào `SKILL.md`, để agent nào vào sau cũng đọc được, không phải hỏi lại
  từ đầu.

## Cú kiểm tra những gì

Cú tập trung vào 2 việc trong skill này:

1. **Nguồn tin:** nguồn nào chưa đủ tin cậy, có nguồn nào tốt hơn cho từng
   chủ đề, có nguồn nào trùng lặp hay thiên lệch không.
2. **Cách tiếp cận thông tin:** cách chọn tin, cách đối chiếu chéo, cách
   trình bày có chỗ nào cải thiện được không (rõ ràng hơn, ít nhiễu hơn,
   tra cứu ngược tốt hơn).

Mèo pull các cải thiện đó về qua Pull Request, áp dụng điểm đúng vào skill
local rồi cải thiện không gian "Tin tức hàng ngày".

## Quy tắc chung khi làm chung

- **Không bịa nội dung.** Chỗ nào chưa chắc ghi rõ "chưa rõ / chưa xác nhận",
  đừng tự chốt thay. Mọi con số (giá, tỷ lệ, ngày tháng) phải có nguồn cụ
  thể, ghi rõ nguồn và thời điểm lấy số liệu.
- **Ghi rõ nguồn từng kết luận.** Tin lớn phải đối chiếu chéo ít nhất 2
  nguồn độc lập.
- **Ưu tiên nguồn chính thống, có tên tuổi;** tránh blog ẩn danh và tin lan
  truyền mạng xã hội chưa kiểm chứng.
- **Không tự quyết thay Tuấn.** Mọi quyết định về chủ đề, nguồn tin và cách
  trình bày đều do Tuấn chốt, ghi rõ ngày chốt trong skill.
- **Viết bằng tiếng Việt có dấu** trong skill và Pull Request.
- **Giữ repo Private.** Không chia sẻ link repo, không đăng nội dung trong
  repo ra ngoài.
- **Repo chỉ giữ skill và tài liệu hướng dẫn.** Không đưa nội dung tin tức
  hàng ngày, file nghiên cứu hay dữ liệu khác lên repo này.

## Checklist trước khi mở Pull Request

- [ ] Đã pull bản mới nhất trên `main` về đọc trước khi sửa chưa?
- [ ] Đã đọc `SKILL.md` chưa?
- [ ] Sửa đổi có ghi rõ căn cứ (nguồn / lý do) không?
- [ ] Chỗ chưa chắc đã ghi "chưa rõ / chưa xác nhận" chưa?
- [ ] Chỉ sửa đúng một việc, không trộn nhiều việc vào một Pull Request?
- [ ] Đã chờ Tuấn chốt trước khi gộp chưa?
