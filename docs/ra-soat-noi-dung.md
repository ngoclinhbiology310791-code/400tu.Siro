# Rà soát nội dung — app nghe tiếng Anh cho Siro và Bul

Hai bé là Siro (7 tuổi, anh) và Bul (4 tuổi, em); Milo và Cola là hai chú gấu đồng hành, xuất hiện trong bốn truyện chứ không chen vào mọi truyện. Tên thật của hai bé không còn ở bất cứ đâu trong dữ liệu hay tài liệu này, và script kiểm tra đã rà cả hai file để chắc điều đó. Những chi tiết gia đình nhận diện được trong truyện cũ — ông từng làm nghề gì, chú và dì làm nghề gì, bé muốn theo nghề của bố — đều đã thành chuyện chung chung về việc hai anh em gặp những người lớn với nhiều nghề khác nhau.

## Số lượng cuối cùng

Bản cũ có 20 chủ đề và đúng 400 mục, mỗi chủ đề tròn 20 — dấu hiệu của việc lấp cho đủ số, và con số ấy nằm trong truyện cuối cùng nên hai bé đã quen gọi nó là app 400 từ. Nhưng 400 mục đó không phải 400 từ học được: 16 từ xuất hiện ở hai chủ đề, nhiều cặp là đồng nghĩa không phân biệt nổi bằng hình như gift/present hay jacket/coat, và một loạt từ nữa không có hình đúng nghĩa hoặc trừu tượng tới mức không dựng nổi câu hỏi công bằng. Sau khi dọn sạch, phần còn lại là 372 từ riêng biệt.

Thay vì để app hứa một con số rồi giao ít hơn, tôi bổ sung 28 từ mà hai bé gặp hằng ngày để con số thành thật. Bản mới có 21 chủ đề, đúng 400 từ riêng biệt và sạch, 67 truyện và 104 mẫu câu. Hai mươi tám từ thêm vào không phải đồ lấp: đó là mì, kem, sô-cô-la, bánh quy, chanh, ngôi nhà, chìa khóa, cái hộp, đôi dép, kính râm, bong bóng, bài hát, người bạn, nóng, lạnh, ốm, con chuột, vỏ ốc biển, gấu koala, con vẹt, con ong, ốc sên, hoa hướng dương, cái giỏ, cái lều, lâu đài, cầu lông và câu cá. Mười lăm từ ở mức 1 và mười ba từ ở mức 2, không từ nào ở mức 3, vì mục đích là cho Bul và Siro thêm thứ dùng được chứ không phải thêm gánh nặng.

| Chủ đề | Từ | Mức 1/2/3 | Truyện (mức 1) |
|---|---|---|---|
| Trường học | 20 | 9/9/2 | 5 (2) |
| Gia đình và nghề nghiệp | 22 | 8/7/7 | 5 (3) |
| Cơ thể và sức khỏe | 19 | 10/9/0 | 3 (2) |
| Màu sắc và thiên nhiên | 21 | 12/8/1 | 3 (2) |
| Số đếm | 17 | 5/7/5 | 3 (2) |
| Động vật hoang dã | 22 | 7/10/5 | 3 (2) |
| Nông trại và biển cả | 22 | 12/9/1 | 3 (2) |
| Đồ ăn và thức uống | 25 | 14/10/1 | 3 (2) |
| Rau củ và khu vườn | 19 | 6/8/5 | 3 (1) |
| Đồ chơi và sân chơi | 17 | 7/7/3 | 3 (1) |
| Quần áo | 20 | 7/9/4 | 3 (1) |
| Ngôi nhà | 20 | 9/10/1 | 3 (1) |
| Đồ dùng nhà bếp | 15 | 5/8/2 | 3 (1) |
| Thế giới quanh em | 22 | 5/12/5 | 3 (1) |
| Phương tiện giao thông | 18 | 7/9/2 | 3 (2) |
| Thể thao | 17 | 6/7/4 | 3 (1) |
| Hành động hằng ngày (mới) | 16 | 9/7/0 | 3 (2) |
| Hình khối và kích thước | 14 | 6/4/4 | 3 (1) |
| Cảm xúc | 22 | 9/5/8 | 3 (2) |
| Thời gian (chỉ cho Siro) | 15 | 2/5/8 | 3 (0) |
| Lễ hội | 17 | 5/6/6 | 3 (1) |

## Độ khó, và vì sao không cần trường tuổi riêng

Mức 1 là từ Bul chơi ngay được: cụ thể, quen trong ngày, chỉ bằng hình là ra — cat, apple, red, one đến five, happy, eat. Mức 2 là từ Bul gặp khi đã chắc mức 1, còn với Siro thì thường ngày. Mức 3 dành chủ yếu cho Siro: trừu tượng (yesterday, equal, brave), xa lạ (village, vet, dentist, van, tractor), hoặc cặp dễ nhầm (uncle/aunt, heavy/light). Tổng thể có 160 từ mức 1, 166 từ mức 2 và 74 từ mức 3, nên Bul có một kho thật sự để chơi chứ không phải vài từ tượng trưng.

Tôi không thêm trường `minAge` cho từng từ vì nó sẽ nói lại đúng điều mức độ khó đã nói, mà hai nguồn sự thật thì sớm muộn cũng lệch nhau. Thay vào đó mỗi chủ đề có `olderOnly`, và chỉ chủ đề Thời gian mang dấu đó: nó chỉ có hai từ mức 1 (morning, night), không đủ để dựng câu hỏi bốn lựa chọn cho Bul, mà ép afternoon/evening xuống mức 1 thì sai vì hình mặt trời lúc chiều và lúc tối quá giống nhau với trẻ 4 tuổi. Mọi chủ đề còn lại đều có ít nhất năm từ mức 1.

Truyện và mẫu câu đều có `level`: 1 là ngắn và dùng từ quen, hợp Bul; 2 là cho Siro. Có 32 truyện mức 1 và 35 truyện mức 2, và trừ chủ đề Thời gian, chủ đề nào cũng có ít nhất một truyện Bul nghe được. Mẫu câu mức 1 là câu khẳng định ngắn kiểu "I like cats."; mẫu câu hỏi và mẫu có khái niệm ("How many...?", "What time is it?") lên mức 2.

## Emoji: lỗi nặng nhất của bản cũ

Bé nghe rồi chọn hình, nên hình trùng là câu hỏi hỏng. Bản cũ có chín chủ đề chứa emoji trùng ngay trong chủ đề — áo khoác, áo choàng và áo mưa cùng là 🧥; phòng ngủ, chăn và gối cùng là 🛌; hôm nay, tháng và thứ hai cùng là 📅; quà tặng và món quà cùng là 🎁 — và trên toàn bộ dữ liệu có 58 emoji bị dùng cho nhiều từ, nên một vòng ôn tập trộn chủ đề sẽ sai ngay.

Tệ hơn cả trùng là sai nghĩa. Xích đu là vòng quay ngựa gỗ 🎠, bập bênh là tàu lượn 🎢, tàu ngầm là ca nô 🚤, khăn tắm là cuộn giấy vệ sinh 🧻, áo len là áo phao cứu hộ 🦺, chân váy là áo cánh 👚, lò vi sóng là phích cắm 🔌, thảm là cuộn len 🧶, cổ là hươu cao cổ 🦒, nhiều (many) là hộp cơm 🍱, bác sĩ thú y là con mèo, tài xế là xe tắc-xi, bàn học và cái bàn đều là cái ghế, bảng là ô vuông đen, sở thú là sư tử, công viên và cái cây cùng một hình, hồ và buổi sáng cùng một hình. Trẻ học bằng hình sẽ học sai, mà học sai rồi sửa khó hơn học mới.

Bản mới bảo đảm mỗi emoji chỉ dùng cho một từ trong toàn bộ dữ liệu, không chỉ trong chủ đề. Chỗ nào không có emoji đơn đúng nghĩa mà từ vẫn cần giữ, tôi ghép hai emoji để hình tự nói được: bàn học 🪑📚, cục tẩy ✏️🧽, phòng học 👩‍🏫🧑‍🎓, bác sĩ thú y 🧑‍⚕️🐶, áo mưa 🧥🌧️, phòng ngủ 🚪🛏️, nhà bếp 🏠🍳, đồn cảnh sát 👮🏢, sở thú 🦁🐘, bóng đá 🏃⚽, súp ♨️🥣, hình chữ nhật 🟩🟩 (hai hình vuông ghép lại đúng là hình chữ nhật). App cần biết rằng emoji có thể là hai ký tự và cho chúng đủ chỗ. Chỗ nào từ không đủ quan trọng để biện minh cho một hình gượng ép, tôi bỏ từ.

Về ký tự hỏng: tôi rà toàn bộ file cũ và không tìm thấy ký tự thay thế nào trong dữ liệu, kể cả ở các emoji ghép bằng dấu nối. Script kiểm tra của bản mới vẫn chặn ký tự hỏng để sau này ai sửa dữ liệu cũng bị nhắc.

## Tiếng Anh và nghĩa tiếng Việt

Lỗi phổ biến nhất là thiếu mạo từ và câu cụt: "Turn on computer.", "A white paper.", "Read in library.", "Doctor helps people.", "Elephant is big.", "Long trunk.", "Camel in desert.", "One hump.", "In water.", "Sunday is holiday.", "Police is brave." (police là danh từ tập thể, từ đúng cho một người là police officer), "I like strawberry and grape.", "Do you like tomato?", "Bear likes honey.", "I drink water in a glass.", "Brush your tooth." Hầu hết ví dụ thứ hai của bản cũ là mảnh câu, nên tôi viết lại phần lớn ví dụ thành câu trọn vẹn mà trẻ có thể nghe và bắt chước được.

Câu đố cũ phần lớn tốt và tôi giữ chúng làm bậc nghe cao nhất. Tôi chỉ sửa những câu đố mẹo tới mức trẻ biết từ cũng không đoán nổi, như quả cam được đố là "loài quả trùng tên với màu của nó", táo gắn với thành ngữ "keeps the doctor away", hay màu hồng phải suy ra từ phép trộn màu. Cầu vồng trong câu đố có bảy màu mà trong truyện lại có sáu; nay cả hai chỗ đều nói nhiều màu. Truyện cuối cùng của bản cũ khoe "We finished the 400 words!"; nay con số ấy đúng thật, nhưng câu vẫn được viết lại thành lời khen ấm hơn vì trẻ không cần đếm từ để thấy mình giỏi.

Nghĩa tiếng Việt nay viết thường và có loại từ, như lời nói với trẻ: quyển sách, cái kéo, củ cà rốt, con voi. Vài nghĩa lệch đã được sửa, chẳng hạn cup không phải cái tách, fork là cái nĩa, diamond trong chủ đề hình khối là hình thoi chứ không phải kim cương, và brother/sister không gán cứng anh hay chị vì tiếng Anh không nói điều đó.

## Từ trùng, từ bị bỏ và phần thêm mới

Mười sáu từ xuất hiện ở hai chủ đề trong bản cũ. Tôi giữ mỗi từ ở nơi tự nhiên nhất: thư viện về Thế giới quanh em, ô tô và tàu hỏa về Giao thông, bóng ở Đồ chơi, cầu ở Thế giới quanh em, vườn ở Ngôi nhà, đồng hồ treo tường ở Ngôi nhà, bồn rửa ở Ngôi nhà, và mặt trời, mưa, bầu trời, cầu vồng chỉ còn ở Màu sắc và thiên nhiên thay vì lặp lại ở Rau củ. Ngoại lệ duy nhất là orange, vì quả cam và màu cam là hai nghĩa thật, với hai hình khác nhau.

Những từ bị bỏ hẳn gồm ba nhóm. Cặp đồng nghĩa không phân biệt nổi bằng hình: gift/present, prize/trophy, jacket/coat, ball/football trong cùng chủ đề, count/number, broom/mop, grass/seed dùng chung hình. Từ không có hình đúng nghĩa mà lại không thiết yếu: xích đu, bập bênh, tàu ngầm, khăn tắm, áo len, chân váy, thảm, gối, gara, lò vi sóng, nước rửa bát, cái bàn, cổ, má, hồ bơi (hình gần như y hệt bơi lội), tài xế. Và từ trừu tượng không vẽ nổi thành lựa chọn công bằng: many, few, thick, thin, wide, large (trùng nghĩa với big), oval, nice (đã có kind), now, second (hình gần như y hệt minute), month, success, finished, healthy, win, play trong chủ đề thể thao, skipping vì đã có jump rope. Từ trừu tượng mà vẫn vẽ được — plus, minus, equal, first, last, yesterday, week, year, brave, kind — thì ở lại với mức 3.

Phần thêm mới gồm một chủ đề và vài từ lẻ. Chủ đề mới duy nhất là Hành động hằng ngày, 16 động từ như eat, drink, sleep, read, write, draw, wash, clap, wave, hug, play, vì bản cũ có màu sắc, số, cơ thể và cảm xúc nhưng gần như không có động từ sinh hoạt, mà đó là thứ trẻ 4 tuổi diễn lại được ngay khi nghe. Các từ lẻ lấp chỗ trống khó hiểu của bản cũ: chủ đề gia đình không có mẹ và bố, cơ thể không có đầu, mặt và ngón tay, quần áo có nhẫn mà không có mũ bảo hiểm, lễ hội không có sinh nhật, và khu vườn nhắc con bướm trong truyện nhưng không dạy từ đó. Biển và gió cũng là từ mới.

Chủ đề được sắp lại theo thứ tự học thay vì giữ số thứ tự cũ: cơ thể, màu sắc và số đếm lên sớm, còn hình khối, cảm xúc, thời gian và lễ hội xuống cuối.

## Hợp đồng dữ liệu

`js/data.js` chạy được trong trình duyệt (`window.KIDS_DATA`) lẫn Node (`module.exports`). Mỗi chủ đề có `id`, `title`, `icon`, `olderOnly`, `words`, `patterns` và `stories`. Mỗi từ có `id` duy nhất, `en` viết thường, `display`, `vi`, `emoji`, `riddle`, `riddleVi`, `examples` (ít nhất một, phần lớn là hai), `phonics`, `say`, `find` và `difficulty`.

Trường `find` đã xử lý loại từ thay vì bắt app đoán: "Find the book.", "Find the color red.", "Find the number three.", "Find the plus sign.", "Who is happy?", "Which one is big?", "Who is swimming?", "Show me: jump rope" kiểu động từ thành "Show me: clap your hands!", và danh từ số nhiều hay không đếm được vẫn tự nhiên như "Find the scissors." hay "Find the milk." Trường `say` thường trùng `en`, chỉ khác khi máy đọc hay sai, chẳng hạn T-shirt thành "tee shirt".

`phonics.initial` luôn là một chữ cái thường để trò chơi nhóm theo chữ cái không vỡ. `phonics.chunks` chỉ điền cho 88 từ ngắn và đều đặn, và script kiểm tra bắt các mảnh ghép lại phải đúng bằng từ đó; còn lại để null chứ không bịa cách đánh vần cho elephant hay tomorrow.

## Kiểm tra bằng script

Script nạp `data.js` bằng Node và kiểm tra: id duy nhất, emoji duy nhất trong chủ đề và trên toàn bộ dữ liệu, đủ trường bắt buộc, `find` và câu đố không rỗng, ví dụ có đủ hai thứ tiếng, độ khó trong khoảng 1 đến 3, `en` viết thường, chunks ghép lại đúng từ, truyện và mẫu câu đều có level, chủ đề không đánh dấu cho bé lớn thì phải có đủ từ mức 1, không ký tự hỏng, và không còn tên thật của hai bé trong dữ liệu hay tài liệu. Kết quả lần chạy cuối: 21 chủ đề, đúng 400 từ riêng biệt, 67 truyện, 104 mẫu câu, độ khó 160/166/74, và không lỗi nào.
