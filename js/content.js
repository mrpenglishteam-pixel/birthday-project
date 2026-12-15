/* =====================================================================
   A LITTLE SPACE FOR YOU — NỘI DUNG
   ---------------------------------------------------------------------
   Đây là file DUY NHẤT bạn cần sửa để thay nội dung website.
   - Chỉ sửa phần chữ nằm trong dấu ngoặc kép "..." hoặc `...`.
   - Giữ nguyên dấu phẩy, ngoặc nhọn { } và ngoặc vuông [ ].
   - Ảnh đặt trong thư mục assets/images/, video trong assets/videos/.
   - Những chỗ có chữ [TẠM] là nội dung viết thử, nhớ thay bằng lời của bạn.
   ===================================================================== */

const CONTENT = {

  /* ---------- Người được chúc mừng ---------- */
  her: {
    fullName: "Trần Diễm Quỳnh",
    // Tên hiển thị lớn, mỗi phần tử là một dòng. Dòng thứ hai sẽ in nghiêng màu đất.
      displayName: ["Diễm", "Quỳnh"],
    shortName: "Quỳnh",
    birthday: "2001-12-16",          // Định dạng NĂM-THÁNG-NGÀY
    // Tuổi và "Issue No." được tự tính từ ngày sinh.
    // Muốn cố định năm tổ chức thì điền số, ví dụ 2026. Để null là tự động.
    celebrationYear: 2026
  },

  /* ---------- Người tặng ---------- */
  from: "Htran",

  /* ---------- 01 · The Opening (trang bìa) ---------- */
  opening: {
    greeting: "A little corner, for only you.",
    note: "Limited edition: Only 1.",
    button: "Special edition"
  },

  /* ---------- 02 · Her Little World ---------- */
  portrait: {
    src: "assets/images/portrait.webp",
    alt: "Chân dung Diễm Quỳnh",
    focus: "50% 22%"                 // Điểm lấy nét khi ảnh bị cắt khung (ngang% dọc%)
  },
  intro: " Trần Diễm Quỳnh - người cười không ra tiếng.",
  littleThings: [
    "Một thể loại nhạc: nhạc Capcut giật giật.",
    "Một thành phố: Seoul",
    "Một mùa trong năm: Mùa hanh",
    "Một món ăn: Chè bưởi",
    "Một thể loại phim: Drama.",
    "Một màu sắc: Baby pink."
  ],

  /* ---------- 03 · Moments We Keep ----------
     Ảnh chia theo chương (giai đoạn). Mỗi ảnh:
       src     ảnh lớn (khuyên dùng .webp rộng khoảng 1600px) — dùng khi xem toàn màn hình
       thumb   (không bắt buộc) bản nhỏ khoảng 800px để trang tải nhanh
       caption chú thích một dòng
       story   (không bắt buộc) câu chuyện ngắn, hiện khi xem ảnh toàn màn hình
       focus   (không bắt buộc) điểm giữ lại khi ảnh bị cắt khung, ví dụ "50% 20%"
     Bố cục tự động sắp xếp. Muốn tự chọn thì thêm  layout: ["A","D","B","C"]
       A = ảnh ngang lớn + ảnh dọc nhỏ (2 ảnh)    B = hai ảnh dọc so le (2 ảnh)
       C = một ảnh tràn rộng + câu chuyện (1 ảnh)  D = dải 3–4 ảnh nhỏ (D3 / D4 để chọn số ảnh)
     Gợi ý: A và C hợp với ảnh ngang, B và D hợp với ảnh dọc. */
  moments: [
    {
      chapter: "",
      line: "",
      layout: ["C", "D4", "B"],
      photos: [
        { src: "assets/images/moment-01.webp", thumb: "assets/images/moment-01-thumb.webp", focus: "50% 40%", caption: "", story: "" },
        { src: "assets/images/moment-02.webp", thumb: "assets/images/moment-02-thumb.webp", focus: "50% 30%", caption: "" },
        { src: "assets/images/moment-03.webp", thumb: "assets/images/moment-03-thumb.webp", focus: "50% 30%", caption: "" },
        { src: "assets/images/moment-04.webp", thumb: "assets/images/moment-04-thumb.webp", focus: "50% 25%", caption: "" },
        { src: "assets/images/moment-05.webp", thumb: "assets/images/moment-05-thumb.webp", focus: "50% 30%", caption: "" },
        { src: "assets/images/moment-06.webp", thumb: "assets/images/moment-06-thumb.webp", focus: "50% 30%", caption: "" },
        { src: "assets/images/moment-07.webp", thumb: "assets/images/moment-07-thumb.webp", focus: "50% 50%", caption: "" }
      ]
    },
    {
      chapter: "",
      line: "",
      layout: ["B", "D4", "C"],
      photos: [
        { src: "assets/images/moment-08.webp", thumb: "assets/images/moment-08-thumb.webp", focus: "50% 35%", caption: "", story: "" },
        { src: "assets/images/moment-09.webp", thumb: "assets/images/moment-09-thumb.webp", focus: "50% 40%", caption: "" },
        { src: "assets/images/moment-10.webp", thumb: "assets/images/moment-10-thumb.webp", focus: "50% 75%", caption: "" },
        { src: "assets/images/moment-11.webp", thumb: "assets/images/moment-11-thumb.webp", focus: "50% 50%", caption: "" },
        { src: "assets/images/moment-12.webp", thumb: "assets/images/moment-12-thumb.webp", focus: "50% 35%", caption: "" },
        { src: "assets/images/moment-13.webp", thumb: "assets/images/moment-13-thumb.webp", focus: "50% 40%", caption: "" },
        { src: "assets/images/moment-14.webp", thumb: "assets/images/moment-14-thumb.webp", focus: "50% 45%", caption: "" }
      ]
    },
    {
      chapter: "",
      line: "",
      layout: ["B", "C", "A", "B"],
      photos: [
        { src: "assets/images/moment-15.webp", thumb: "assets/images/moment-15-thumb.webp", focus: "50% 50%", caption: "", story: "" },
        { src: "assets/images/moment-16.webp", thumb: "assets/images/moment-16-thumb.webp", focus: "50% 25%", caption: "" },
        { src: "assets/images/moment-17.webp", thumb: "assets/images/moment-17-thumb.webp", focus: "50% 40%", caption: "" },
        { src: "assets/images/moment-18.webp", thumb: "assets/images/moment-18-thumb.webp", focus: "50% 50%", caption: "" },
        { src: "assets/images/moment-19.webp", thumb: "assets/images/moment-19-thumb.webp", focus: "50% 30%", caption: "" },
        { src: "assets/images/moment-20.webp", thumb: "assets/images/moment-20-thumb.webp", focus: "50% 55%", caption: "" },
        { src: "assets/images/moment-21.webp", thumb: "assets/images/moment-21-thumb.webp", focus: "50% 40%", caption: "" }
      ]
    },
    {
      chapter: "",
      line: "",
      layout: ["C", "A", "B", "D3"],
      photos: [
        { src: "assets/images/moment-22.webp", thumb: "assets/images/moment-22-thumb.webp", focus: "50% 50%", caption: "", story: "" },
        { src: "assets/images/moment-23.webp", thumb: "assets/images/moment-23-thumb.webp", focus: "50% 50%", caption: "" },
        { src: "assets/images/moment-24.webp", thumb: "assets/images/moment-24-thumb.webp", focus: "50% 60%", caption: "" },
        { src: "assets/images/moment-25.webp", thumb: "assets/images/moment-25-thumb.webp", focus: "50% 40%", caption: "" },
        { src: "assets/images/moment-26.webp", thumb: "assets/images/moment-26-thumb.webp", focus: "50% 45%", caption: "" },
        { src: "assets/images/moment-27.webp", thumb: "assets/images/moment-27-thumb.webp", focus: "50% 30%", caption: "" },
        { src: "assets/images/moment-28.webp", thumb: "assets/images/moment-28-thumb.webp", focus: "50% 40%", caption: "" },
        { src: "assets/images/moment-29.webp", thumb: "assets/images/moment-29-thumb.webp", focus: "50% 20%", caption: "", story: "" }
      ]
    }
  ],

  /* ---------- 04 · Words From Your People ----------
     excerpt = câu trích ngắn (1–2 dòng) hiện sẵn
     full    = toàn bộ lời chúc, hiện khi bấm "Đọc tiếp" (để trống "" nếu không có) */
  wishes: [
    { name: "Bố Mẹ", relation: "bố mẹ", excerpt: "Chúc mừng sinh nhật con gái! Bước sang tuổi mới, bố mẹ chúc con luôn tự tin vào lựa chọn của mình, vững vàng trước những thử thách và luôn yêu thương bản thân!" }
  ],

  /* Video lời chúc. Dùng MỘT trong hai cách:
       src:     "assets/videos/ten-file.mp4"   (file nhỏ hơn khoảng 20 MB)
       youtube: "mã video"  (phần sau watch?v= ; nên để chế độ Không công khai) */
  videos: [
    { name: "Recap", duration: "4:38", poster: "assets/images/video-poster-01.webp", src: "assets/videos/hanh-trinh.mp4", youtube: "" },
    { name: "Lời chúc", duration: "", poster: "assets/images/video-poster-02.webp", src: "", youtube: "fOboJRX4BVM" }
  ],

  /* ---------- 05 · A Letter For You ----------
     Mỗi phần tử trong paragraphs là một đoạn văn.
     Viết "✳" làm một đoạn riêng để chèn dấu ngăn cách giữa các ý.
     [TẠM] Toàn bộ lá thư dưới đây là viết thử, hãy thay bằng lời của bạn. */
  letter: {
    invitation: "A letter from me❤️.",
    greeting: "Gửi Quỳnh",
    paragraphs: [
      "Bình thường t sẽ viết bằng tiếng Anh cho đỡ trẩu, nhưng thôi t quyết định viết tiếng Việt cho trẩu hơn :))) T nghĩ m luôn biết m cần phải làm gì và làm nó như thế nào, đấy là 1 trong những phẩm chất t thích nhất ở m.",
      "Chỉ có cái tội là hay nghĩ lắm, kiểu muốn tìm ra giải pháp cho mọi thứ, nhưng tiếc là đời m có những thứ không có giải pháp, nên t chúc m không phải nghĩ nhiều nữa.",
      "✳",
      "Năm nay m làm được khá nhiều thứ rồi, nhưng t biết m sẽ có làm được nhiều hơn với cái nết của m, nên keep up nhé, vì t nghĩ m sẽ không back down khỏi bất cứ thử thách nào cả.",
      "Cuối cùng thì as always, t mong mọi điều tốt đẹp tuyệt vời nhất sẽ đến với m."
    ],
    signOff: "From your bestie,",
    signature: "Htran."
  },

  /* ---------- 06 · Until Next Year ---------- */
  ending: {
    photo: "assets/images/ending.webp",
    alt: "Ảnh kỷ niệm của hai đứa",
    focus: "50% 30%",
    headline: ["Happy", "Birthday!"],
    closing: "See ya in the next edition.",
    replay: "Đọc lại từ đầu"
  }
};
