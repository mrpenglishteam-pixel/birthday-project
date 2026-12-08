# A Little Space For You

Một website sinh nhật dạng "tạp chí một bản duy nhất", làm riêng cho Trần Diễm Quỳnh.
HTML, CSS và JavaScript thuần, không framework, không cần server.

## Xem thử trên máy

Mở thẳng file `index.html` bằng trình duyệt là chạy được.
Nếu muốn giống lúc đưa lên mạng hơn, mở Terminal trong thư mục này và chạy:

```bash
python3 -m http.server 8000
```

rồi vào `http://localhost:8000`.

Mẹo khi chỉnh: thêm `#moments`, `#words`, `#letter` hoặc `#ending` vào cuối địa chỉ để nhảy thẳng tới phần đó, bỏ qua trang bìa.

## Thay nội dung

**Mọi nội dung nằm trong một file duy nhất: `js/content.js`.** Không cần sửa file nào khác.

| Muốn đổi | Sửa ở đâu trong `content.js` |
| --- | --- |
| Tên, ngày sinh | `her` |
| Lời chào trang bìa | `opening` |
| Ảnh chân dung, lời giới thiệu, "Little things" | `portrait`, `intro`, `littleThings` |
| Ảnh kỷ niệm, chú thích, câu chuyện | `moments` |
| Lời chúc | `wishes` |
| Video | `videos` |
| Lá thư | `letter` |
| Ảnh và câu kết | `ending` |

Những chỗ có chữ `[TẠM]` là nội dung viết thử. Lá thư cũng là viết thử.

### Ảnh

**Cách nhanh nhất: dùng công cụ nén ảnh có sẵn.**

1. Cài Python (máy Mac có sẵn) rồi cài thư viện một lần: `pip install Pillow`
   (ảnh `.HEIC` của iPhone thì cài thêm `pip install pillow-heif`).
2. Tạo thư mục `anh-goc/` ngay cạnh `index.html` và chép ảnh gốc vào đó.
3. Chạy `python3 tools/optimize_images.py`.

Công cụ sẽ xoay ảnh đúng chiều, xoá thông tin vị trí GPS, tạo bản 1600px và bản nhỏ 800px trong `assets/images/`,
rồi in sẵn các dòng để dán vào `content.js`. Thư mục `anh-goc/` không bị đưa lên GitHub.

**Nếu không muốn dùng công cụ:** xuất ảnh sang `.webp` hoặc `.jpg`, cạnh dài khoảng 1600px, 150 đến 350 KB
(có thể dùng [Squoosh](https://squoosh.app)), chép vào `assets/images/` và sửa đường dẫn trong `content.js`.

Ảnh được tự động cắt cho vừa khung. Nếu mặt người bị cắt mất, thêm `focus: "50% 20%"`
(số đầu là ngang, số sau là dọc; số dọc nhỏ hơn thì giữ phần trên của ảnh).

Ảnh trong mỗi chương được tự động xếp bố cục. Muốn tự chọn thì thêm `layout: ["A", "D", "B", "C"]` vào chương đó:

- **A**: một ảnh ngang lớn và một ảnh dọc nhỏ (2 ảnh)
- **B**: hai ảnh dọc so le (2 ảnh)
- **C**: một ảnh tràn rộng kèm câu chuyện (1 ảnh)
- **D**: một dải 3 đến 4 ảnh nhỏ (trên điện thoại thì vuốt ngang được)

Mỗi chương nên có 4 đến 8 ảnh. Cả trang đã được thiết kế cho 20 đến 30 ảnh.

### Video

Có hai cách:

- **File nhỏ (dưới khoảng 20 MB)**: chép vào `assets/videos/` và điền `src: "assets/videos/ten-file.mp4"`.
- **File lớn**: tải lên YouTube ở chế độ **Không công khai**, rồi điền mã video vào `youtube`
  (với link `https://www.youtube.com/watch?v=abc123XYZ` thì mã là `abc123XYZ`).

Nhớ thay cả ảnh bìa `poster` của video.

## Cấu trúc thư mục

```
birthday-website/
├── index.html          Khung trang (6 phần, lightbox, trình phát video)
├── css/
│   ├── fonts.css       Khai báo font tự host
│   └── style.css       Toàn bộ giao diện, các design token nằm ở đầu file
├── js/
│   ├── content.js      ← NỘI DUNG: chỉ cần sửa file này
│   └── main.js         Logic hiển thị và tương tác
├── assets/
│   ├── images/         Ảnh (hiện là ảnh tạm có đánh số)
│   ├── videos/         Video (nếu không dùng YouTube)
│   ├── fonts/          Cormorant Garamond + Manrope (có tiếng Việt)
│   └── icons/          Favicon
├── tools/
│   └── optimize_images.py  Công cụ nén ảnh
├── .nojekyll           Để GitHub Pages phục vụ nguyên trạng
└── README.md
```

## Đưa lên GitHub Pages

GitHub Pages miễn phí cần repository ở chế độ **Public**. Trang có thẻ `noindex` nên Google không đưa lên kết quả tìm kiếm,
nhưng ai có link (hoặc tìm thấy repository) vẫn xem được ảnh và lời chúc.

**Cách 1: tải lên bằng trình duyệt (không cần cài gì)**

1. Vào [github.com/new](https://github.com/new), đặt tên ví dụ `a-little-space`, chọn **Public**, bấm **Create repository**.
2. Bấm **uploading an existing file**, kéo thả **toàn bộ nội dung** thư mục này vào (không kéo thư mục `anh-goc/`), bấm **Commit changes**.
3. Vào **Settings → Pages**. Ở **Source** chọn **Deploy from a branch**, nhánh `main`, thư mục `/ (root)`, bấm **Save**.
4. Đợi 1 đến 2 phút, tải lại trang Settings → Pages để thấy địa chỉ dạng `https://ten-ban.github.io/a-little-space/`.

**Cách 2: dùng Git**

```bash
git init && git add . && git commit -m "A Little Space For You"
git branch -M main
git remote add origin https://github.com/TEN-BAN/a-little-space.git
git push -u origin main
```

Rồi làm bước 3 và 4 ở trên.

### Ảnh xem trước khi gửi link

Khi gửi link qua Messenger, Zalo hay Facebook, ảnh xem trước là `assets/images/og-cover.jpg` (ảnh trang bìa).
Sau khi có địa chỉ website, mở `index.html` và thay chữ `SITE_URL` bằng địa chỉ đó (bỏ dấu `/` ở cuối), ví dụ:

```html
<meta property="og:image" content="https://ten-ban.github.io/a-little-space/assets/images/og-cover.jpg">
```

### Cập nhật sau khi đã đăng

Sửa file trên máy rồi tải lên lại (Cách 1: vào repository, **Add file → Upload files**; Cách 2: `git add . && git commit -m "cap nhat" && git push`).
GitHub Pages tự cập nhật sau khoảng một phút.

### Kiểm tra trước khi gửi cho Quỳnh

- [ ] Không còn chữ `[TẠM]` nào trong `js/content.js`
- [ ] Đã thay hết ảnh tạm (ảnh có số to ở giữa)
- [ ] Video bấm vào phát được
- [ ] Đã thay `SITE_URL` trong `index.html`
- [ ] Mở thử link trên điện thoại, bấm qua đủ 6 phần

## Ghi chú kỹ thuật

- Mobile-first, co giãn từ 360px đến màn hình lớn (breakpoint 640px và 1024px).
- Lần mở đầu tiên tải khoảng 400 KB (font, trang bìa, ảnh chân dung). Ảnh khác chỉ tải khi cuộn tới, video chỉ tải khi bấm xem.
- Đã kiểm tra ở các cỡ 360, 390, 768, 1024, 1440px và điện thoại xoay ngang.
- Bàn phím dùng được hết: Tab để di chuyển, Enter để mở, phím mũi tên để chuyển ảnh, Esc để đóng.
- Nếu thiết bị bật "Giảm chuyển động", mọi hiệu ứng được tắt hoặc thay bằng hiện ngay.
- Font: Cormorant Garamond và Manrope, giấy phép SIL Open Font License.
