# Nhật ký thay đổi

## 1.0.0 — Milo và Cola

Bản dựng lại hoàn toàn từ app một file cũ. Tên mới, hai chú gấu vẽ gốc, và phần nghe được làm lại từ đầu.

### Phần nghe

- Mặc định app chỉ đọc đúng từ cần chọn, chậm và rõ. Bản cũ đọc cả câu đố dài cho một bé chưa nghe quen, hiện sẵn chữ đáp án dưới mỗi hình, và đếm ngược mười hai giây.
- Bậc thang ba mức cho từng từ: một từ, rồi câu ngắn, rồi câu đố. Từ tự lên xuống bậc theo việc bé làm được trong những ngày khác nhau.
- Không đồng hồ trong buổi học. Thử thách tốc độ là trò riêng cho bé lớn, đếm lên, và không ghi vào lịch ôn.
- Sai không có còi, không đỏ, không mất điểm, không tự chuyển câu. Hình sai mờ đi, từ được đọc lại, bé chọn tiếp; từ đó quay lại sau vài câu và vào lịch ôn ngày mai.

### Ghi nhớ

- Hồ sơ riêng cho từng bé, mỗi bé một bạn gấu, tiến độ và lịch ôn tách biệt hoàn toàn.
- Hai chế độ theo tuổi thật sự khác nhau: buổi của bé bốn tuổi ngắn, không chữ cái, không điểm số, nhiều vận động; bé bảy tuổi có đánh vần, câu đố và mục tiêu tuần.
- Lịch ôn ngắt quãng đơn giản hợp trẻ, chỉ giãn khi bé nhớ đúng ngay lần đầu trong những ngày khác nhau.
- "Buổi học hôm nay" là cửa chính; lưới chủ đề lùi xuống thành phần chơi tự do.
- Cùng một từ gặp nhiều chiều cách nhau, gợi ý tiếng Việt lùi dần, thưởng gắn với việc ôn lại.
- Nói theo có ghi âm và nghe lại giọng mình, cố ý không chấm điểm giọng nói.

### Nội dung

- 21 chủ đề, 400 từ riêng biệt, 67 truyện, 104 mẫu câu. Emoji duy nhất trên toàn bộ dữ liệu — bản cũ có 58 emoji dùng cho nhiều từ, nên một vòng ôn trộn chủ đề sẽ sai ngay.
- Mức độ khó cho từng từ, mức cho truyện và mẫu câu, chunks chỉ ở những từ đều đặn. Chi tiết trong `docs/ra-soat-noi-dung.md`.

### Kỹ thuật

- Tự chứa và offline thật: không CDN, không phông ngoài, confetti tự vẽ. PWA có manifest, service worker và đủ bộ icon — bản cũ trỏ tới một manifest không tồn tại.
- Giọng đọc được chọn tử tế, phụ huynh nghe thử và đổi được, và app nói rõ khi máy chưa có giọng tiếng Anh.
- Bỏ tab "AI phụ huynh" giả danh; thay bằng tổng kết tính từ dữ liệu thật, sau cổng người lớn.
- Kiểm thử Node cho lõi và trình duyệt thật ở khổ điện thoại và máy tính bảng.
