# Gấu Trắng Học Tiếng Anh — 400 từ của Siro

Bản này là app của một bé, Siro 7 tuổi, và giữ nguyên cấu trúc app đầu tiên mà bé đã quen: trang chủ có thanh tiến độ, nhiệm vụ hằng ngày và lưới 20 chủ đề; mỗi chủ đề có Từ Vựng, Mẫu Câu, Truyện, Nghe Hình, Ghép Chữ, Thẻ Nhớ, Viết Chữ cùng lời khuyên cho bố mẹ. App chỉ có một tiến độ như bản gốc, không có hồ sơ thứ hai, màn hình chọn hồ sơ hay chọn buổi học chen vào giữa đường. Linh vật là một chú gấu trắng Bắc Cực đeo tai nghe và khăn đỏ, ngồi trên băng dưới bầu trời cực quang.

![Trang chủ](docs/screenshots/trang-chu.png)

## Nghe Hình: chỉ nghe một từ

Chạm Nghe Hình là chơi ngay. App đọc đúng từ cần chọn bằng giọng tiếng Anh tốt nhất máy có, chậm và rõ, rồi bé chọn một trong bốn hình lớn. Chữ tiếng Anh không nằm dưới hình, nên bé thật sự phải nghe. Nút loa chỉ đọc lại từ đó, và sau khi chọn, app đọc lại từ, hiện từ cùng nghĩa và câu ví dụ, rồi tự sang câu kế sau bốn giây như bản gốc.

Đồng hồ 12 giây đếm ngược thật, với số giây to, thanh băng tan dần ngay dưới nó và tiếng tích tắc nhỏ tắt được bằng nút loa cạnh đồng hồ. Ba giây cuối đồng hồ chuyển đỏ và nhấp lên theo từng giây. Hết giờ thì lượt đó kết thúc: app hiện hình đúng, đọc lại từ kèm nghĩa và ví dụ, không cộng điểm, rồi tự sang câu kế sau bốn giây. Bấm nút loa nghe lại từ không cộng thêm giờ, nên bé phải quyết định nhanh. Trò Ghép Chữ dùng cùng đồng hồ này với 7 giây như bản gốc.

![Nghe Hình trước khi chọn](docs/screenshots/nghe-hinh-truoc-khi-chon.png)

![Sau khi chọn đúng](docs/screenshots/nghe-hinh-sau-khi-dung.png)

## 400 từ và hình đúng nghĩa

App có 400 từ/nghĩa học trong đúng 20 chủ đề cũ. Nói cho thật chính xác thì có 399 mặt chữ khác nhau, vì `orange` xuất hiện hai lần với hai nghĩa thật là quả cam và màu cam, mỗi nghĩa một hình riêng. Các chủ đề không còn bị ép tròn 20 từ nữa; chúng có từ 14 đến 25 từ, và trò chơi tự lấy tối đa 20 câu nên chủ đề nhỏ không bị lỗi.

Mỗi hình chỉ dùng cho một từ trong toàn bộ app. Những hình sai nghĩa của bản đầu đã được sửa hoặc bỏ, chẳng hạn xích đu không còn là vòng quay ngựa gỗ, tàu ngầm không còn là ca nô, khăn tắm không còn là cuộn giấy vệ sinh. Từ còn thiếu cũng đã được bổ sung, như mother, father, head, face và finger. Nhóm hành động hằng ngày không thành một chủ đề thứ 21 lạ lẫm: read, write, draw, listen về Trường học; eat, drink, cook về Nhà bếp; sleep, wash về Thời gian & Thói Quen; các từ còn lại vào Cơ thể, Đồ chơi, Thể thao, Cảm xúc và Lễ hội.

## Chạy và đưa lên GitHub Pages

App là HTML, CSS và JavaScript thuần, không CDN, không phông ngoài, không quảng cáo, không theo dõi và không gửi dữ liệu của bé đi đâu. Pháo giấy đã được viết lại ngay trong app, còn manifest, service worker và bộ icon gấu trắng đã có thật, nên app cài được và mở lại được khi mất mạng sau lần đầu.

Để xem tại máy, chạy `python3 -m http.server 8000` trong thư mục này rồi mở `http://localhost:8000`. Để đưa lên GitHub Pages, tạo repo tên `gau-trang-hoc-tieng-anh`, đẩy toàn bộ thư mục lên nhánh `main`, rồi vào Settings → Pages và chọn nhánh `main` ở thư mục gốc. App dùng đường dẫn tương đối nên chạy tốt dưới đường dẫn con của GitHub Pages.

Giọng đọc phụ thuộc vào máy của bé. App tự chọn giọng tiếng Anh tự nhiên nhất mà máy có, nhưng nếu máy chỉ có một giọng robot thì bố mẹ nên tải thêm giọng tiếng Anh nâng cao trong phần cài đặt hệ điều hành. Tab lời khuyên cho bố mẹ là những gợi ý viết sẵn theo mức bố mẹ tự đánh giá; nó không phải AI.
