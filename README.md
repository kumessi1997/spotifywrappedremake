# ⚽ Football Wrapped 2026 – Demo dữ liệu Rive

## Chạy
```bash
cd web-demo-2026
python3 -m http.server 8766
# mở http://127.0.0.1:8766/
```
Phải mở qua server. Nếu mở bằng `file://`, trình duyệt sẽ không cho tải `wrapped2026.riv`.

## Tab theme
- **⚽ Bóng đá** (`?theme=football`, mặc định): `wrapped2026.riv`, ảnh trong `clubs/`.
- **📉 Cổ phiếu** (`?theme=stocks`): `wrapped2026stocks.riv`, ảnh trong `stocks/`. Đây là bản troll "Top mã đốt tiền 2026" (FPT, HPG, VCB…). Số liệu là số minh hoạ.

Hai tab dùng chung trường dữ liệu và cách ghép video, chỉ khác dữ liệu mặc định.
- **📍 Listening Place** (`place.html`): `wrapped2026place.riv` (artboard "Listening Place"), ảnh mẫu trong `place/`. Trang riêng, xem phần bên dưới.

## 📍 Listening Place (`place.html`)
Chạm giữa màn hình để sang trang ảnh. Ở đó người dùng **kéo trái/phải** hoặc **nghiêng điện thoại** để nhìn quanh một ảnh hoặc video khoảng 180°.

- **Nền:** chọn 🖼 Ảnh hoặc 🎬 Video (mp4/webm, link hoặc file từ máy). Ảnh và video giữ nguyên tỉ lệ. Khung panorama rộng `844 × tỉ lệ` px và cả chiều ngang tương ứng 180°. Ảnh ~4:1 (ví dụ 4096 × 1000) cho cảm giác nhìn quanh tốt nhất. `place/sample_pano.mp4` là video mẫu để thử.
- **Vị trí thẻ:** mục "Vị trí thẻ trên ảnh" có bản thu nhỏ của panorama. Kéo các ô 1 2 3 để ghim bài hát, hoặc nhập % trong mục từng thẻ. Vị trí lưu thành `cardN/u, v`: tâm thẻ tính theo tỉ lệ 0–1 của chiều ngang và chiều dọc ảnh, nên đổi ảnh khác bề ngang thì thẻ vẫn ở đúng chỗ. Script trong Rive tự đổi `u, v` ra pixel `cardN/x, y`.
- **Video:** Rive không phát được video. Trang đặt `<video>` **sau** canvas, đổi ảnh Rive thành ảnh trong suốt và di chuyển video theo `panX` và `photoWidth` mỗi khung hình. Video trượt lên cùng trang khi `onPlace` bật.
- **Nghiêng:** Rive không đọc được cảm biến. Trang đọc `deviceorientation` (gamma khi cầm dọc, beta khi cầm ngang) rồi ghi vào `tilt` (độ). iOS cần bấm "📱 Bật cảm biến nghiêng" để cấp quyền. Cảm biến chỉ chạy trên **https://** (hoặc localhost), nên thử trên điện thoại phải mở trang qua https. Có công tắc "Đảo chiều" và thanh "Mô phỏng nghiêng" để thử trên máy tính.
- **Trường ViewModel `ListeningPlace`:** chữ `intro, introSub, placeLabel, placeName, b1..b5, lookAround, shareLabel, nextLabel`; ảnh `placePhoto`; thẻ `card1..3/title, artist, image, u, v`; số `tilt` (app ghi), `photoWidth` (app ghi), `panX`, `cardsX`, `onPlace` (script ghi); trigger `next`, `restart`.
- **Nhúng vào app:** `window.loadPlace({...})`, `window.placeControl("next"|"restart")`, `window.setPlaceTilt(độ)` (app native tự đọc cảm biến), hoặc `postMessage({type:"place:load"|"place:control"|"place:tilt", ...})`.

## File
- `index.html`: trang demo, gồm khung điện thoại và bảng chỉnh dữ liệu.
- `wrapped2026.riv`: bản build **đã ký** từ `../wrapped2026project`. Runtime web chỉ chạy script của shader nền khi file đã ký.
- `clubs/`: 16 logo CLB (ô vuông 512 px), dùng làm ảnh mặc định.

## Trường dữ liệu (khớp với ViewModel `Wrapped` trong file Rive)
| Trường | Nội dung |
|---|---|
| `headlineNum`, `headline`, `sub` | câu mở đầu |
| `topLabel`, `listTitle`, `shareLabel` | các nhãn |
| `song1..5/title, artist, notePre, noteHi, notePost` | tên cầu thủ, CLB và ghi chú (đoạn `noteHi` được tô đậm) |
| `song1..5/cover` | ảnh bìa / logo, kích thước bất kỳ, tự cắt vuông |
| `pool1..13` | ảnh nền trong lưới |
| `video` | video của hạng #2: link **YouTube** (watch, youtu.be, Shorts, embed), link file mp4/webm, hoặc file chọn từ máy |
| `videoStart` | giây bắt đầu phát. Tham số `t=` trong link YouTube tự điền vào đây |
| `videoFit` | `cover` lấp đầy khung (cắt bớt), `contain` vừa khung (có viền đen) |
| `videoPoster` | ảnh hiện trong khung video khi chưa có video |

## Cách ghép video
Rive không phát được video, nên trang đặt video (thẻ `<video>` hoặc trình phát YouTube) nằm **sau** canvas:
1. Khi có video, trang bật `hasVideo = true`. File Rive ẩn khung hướng dẫn "VIDEO SLOT".
2. Ở cảnh hạng #2, sau cú zoom, shader nền chuyển sang trong suốt (input `clear` được key trong timeline C3). Video lộ ra, còn header, tên, CLB và thanh tiến trình vẫn nằm trên.
3. Khi file Rive phát sự kiện `scene3`, video chạy lại từ giây `videoStart`. Sang cảnh khác thì video dừng. Cách này áp dụng cho cả video file và YouTube.

Video nên quay dọc. Video được cắt kiểu cover để lấp khung 390 × 844.

### YouTube
- Trang nhúng trình phát YouTube (IFrame API) **sau** canvas. Video tắt tiếng, không có nút điều khiển và tự lặp. Công tắc "Tiếng video" dùng để bật tiếng.
- **Shorts** (dọc 9:16) lấp khung đẹp nhất. Video ngang 16:9 ở chế độ "Lấp đầy" chỉ giữ dải giữa của khung hình.
- Iframe được làm cao hơn khung nên thanh tiêu đề YouTube nằm ngoài vùng nhìn thấy. Nút play/pause của YouTube có thể hiện thoáng qua lúc video vừa bắt đầu.
- Video mà chủ kênh tắt quyền nhúng sẽ báo lỗi "không cho nhúng".
- Trang phải mở qua `http://` (server cục bộ), không mở bằng `file://`.
- Nếu trình duyệt tự dừng video, trang sẽ phát lại khi đang ở cảnh #2.

## Nhúng vào app (WebView / iframe)
```js
window.loadWrapped({ songs: [{ title: "…", cover: "https://…" }], video: "https://youtu.be/VIDEO_ID", videoStart: 12 });
window.wrappedControl("next" | "prev" | "restart");
iframe.contentWindow.postMessage({ type: "wrapped:load", data: {...} }, "*");
```

## Cập nhật file Rive
```bash
cd wrapped2026project && rive . --publish
cp build/wrapped2026project.riv ../web-demo-2026/wrapped2026.riv
cp build/wrapped2026project.riv ../web-demo-2026/wrapped2026place.riv   # tab Listening Place
# bản cổ phiếu
cd ../wrapped2026stocks && rive . --publish
cp build/wrapped2026stocks.riv ../web-demo-2026/wrapped2026stocks.riv
```
