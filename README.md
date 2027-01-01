# Kaipsy

Ứng dụng Android (và web) giúp mọi người học tâm lý học bằng tiếng Việt theo cách dễ hiểu: tự mình trải qua hiện tượng trước, xem hình minh họa động, rồi mới đọc lời giải thích.

## Trong ứng dụng có gì

- **30 bài học ngắn** thuộc 5 chủ đề: bẫy tư duy, trí nhớ và học tập, cảm xúc và tinh thần, con người và đám đông, động lực và thói quen. Mỗi bài gồm 6 bước: tình huống đời thường, hình minh họa động kèm lời giải thích, ví dụ trong đời sống, nghiên cứu đứng sau (có ghi rõ giới hạn của bằng chứng), cách áp dụng, và một câu hỏi kiểm tra.
- **9 thí nghiệm tương tác** mà người học là người tham gia, chủ đề nào cũng có: Stroop, ảo ảnh Müller-Lyer, dãy số (trí nhớ làm việc), danh sách 15 từ (hiệu ứng vị trí), bốn lá bài của Wason, hiệu ứng khung trình bày, đếm chấm theo đám đông (tuân thủ), hai cách nghĩ về một chuyện (đánh giá lại), và hai chiếc máy (phần thưởng bất định).
- **Lầm tưởng hay có cơ sở**: 16 câu nói phổ biến về tâm trí, mỗi câu kèm giải thích và nguồn.
- **Ôn tập ngắt quãng** theo hộp Leitner: bài đã học quay lại sau 1, 3, 7, 14 rồi 30 ngày, dưới dạng tình huống để người học tự gọi tên hiện tượng.
- Giao diện sáng và tối. Chạy hoàn toàn ngoại tuyến. Tiến độ lưu ngay trên máy, không gửi đi đâu.

Kaipsy là tài liệu học, không thay thế cho bác sĩ hay nhà tâm lý.

## Cài lên điện thoại Android

Mỗi lần đẩy code lên GitHub, workflow `Android` tự build một file APK:

1. Mở tab **Actions** của repo, chọn lần chạy mới nhất của workflow **Android**.
2. Tải mục **kaipsy-apk** ở phần Artifacts, giải nén lấy `app-debug.apk`.
3. Chép file vào điện thoại và mở để cài (cần cho phép cài ứng dụng từ nguồn ngoài cửa hàng).

Mọi bản debug đều ký bằng cùng một khóa (`android/app/debug.keystore`, lưu trong repo) và có số phiên bản tăng theo thời điểm build, nên cài bản mới đè lên bản cũ mà không mất tiến độ học. Khóa này không bí mật và chỉ dùng cho bản thử.

Đây là bản debug, dùng để thử và chia sẻ trực tiếp. Muốn đưa lên Google Play, bạn cần tạo khóa ký riêng rồi build bản release (`./gradlew bundleRelease`) trong Android Studio. Mã định danh ứng dụng hiện là `io.github.thanhkaiba.kaipsy`, đặt trong `capacitor.config.ts` và `android/app/build.gradle`. Hãy đổi nếu muốn trước lần phát hành đầu tiên, vì sau khi lên cửa hàng thì không đổi được nữa.

## Phát triển

Cần Node.js 22 trở lên.

```bash
npm install
npm run dev        # chạy bản web tại http://localhost:5173
npm test           # kiểm thử logic và tính toàn vẹn của nội dung
npm run build      # kiểm tra kiểu rồi build vào dist/
```

Build Android trên máy mình cần thêm JDK 21 và Android SDK (cách đơn giản nhất là cài Android Studio):

```bash
npm run android:apk    # build web, đồng bộ sang android/ rồi tạo APK debug
npm run android:open   # mở dự án trong Android Studio
```

File APK nằm ở `android/app/build/outputs/apk/debug/app-debug.apk`.

## Cấu trúc mã nguồn

| Thư mục | Nội dung |
| --- | --- |
| `src/data/` | Toàn bộ nội dung: chủ đề, bài học (`concepts/`), thí nghiệm, lầm tưởng. Kiểu dữ liệu ở `types.ts`. |
| `src/illustrations/` | 30 hình minh họa động bằng SVG, mỗi chủ đề một file. `parts.tsx` và `illus.css` chứa các mảnh ghép và chuyển động dùng chung. |
| `src/experiments/` | Chín thí nghiệm tương tác. |
| `src/pages/`, `src/components/` | Các màn hình và thành phần giao diện. |
| `src/lib/` | Logic thuần, có kiểm thử: lịch ôn tập (`srs.ts`), lưu tiến độ (`store.ts`), tạo câu hỏi (`quiz.ts`), nhắc ôn (`reminder.ts`), dữ liệu thí nghiệm (`experiments.ts`). |
| `android/` | Dự án Android tạo bằng Capacitor: icon, màn hình khởi động, xử lý nút Back. |

### Thêm một bài học

1. Thêm một mục vào file chủ đề tương ứng trong `src/data/concepts/`, theo kiểu `Concept`. Không đổi `id` của bài đã phát hành vì tiến độ người học lưu theo `id`.
2. Vẽ hình minh họa trong `src/illustrations/<chủ-đề>.tsx` và đăng ký theo `id`. Chạy `npm run dev` rồi mở `/gallery.html?t=<chủ-đề>` để xem mọi hình của chủ đề; thêm `&at=2.5` để dừng hoạt cảnh ở giây thứ 2,5.
3. Chạy `npm test`. Bộ kiểm thử báo lỗi nếu bài thiếu phần nào, thiếu hình, tình huống ôn tập (mỗi bài ít nhất 3) để lộ tên khái niệm, hoặc đáp án đúng dễ đoán nhờ độ dài.
