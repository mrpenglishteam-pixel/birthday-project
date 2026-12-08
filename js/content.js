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
  from: "Long",

  /* ---------- 01 · The Opening (trang bìa) ---------- */
  opening: {
    greeting: "Một góc nhỏ, dành riêng cho Diễm Quỳnh.",
    note: "Một ấn bản duy nhất, in đúng một bản.",
    button: "Mở số đặc biệt"
  },

  /* ---------- 02 · Her Little World ---------- */
  portrait: {
    src: "assets/images/portrait.webp",
    alt: "Chân dung Diễm Quỳnh",
    focus: "50% 30%"                 // Điểm lấy nét khi ảnh bị cắt khung (ngang% dọc%)
  },
  intro: "[TẠM] Người hay cười trước khi kể xong câu chuyện của chính mình. Hai mươi lăm năm, và vẫn là người đầu tiên nhớ sinh nhật của tất cả mọi người.",
  littleThings: [
    "[TẠM] Luôn gọi đúng một món quen ở quán quen.",
    "[TẠM] Chụp ảnh hoàng hôn ở mọi nơi cô ấy đến.",
    "[TẠM] Nói “5 phút nữa” nghĩa là 30 phút.",
    "[TẠM] Có một playlist cho từng tâm trạng.",
    "[TẠM] Nhớ ngày sinh của tất cả mọi người, trừ của mình.",
    "[TẠM] Cười to nhất ở những đoạn không ai thấy buồn cười."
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
       C = một ảnh tràn rộng + câu chuyện (1 ảnh)  D = dải 3–4 ảnh nhỏ */
  moments: [
    {
      chapter: "Chương I · 2016",
      line: "[TẠM] Những ngày đầu, khi chưa ai biết mình sẽ thân đến vậy.",
      photos: [
        { src: "assets/images/moment-01.webp", thumb: "assets/images/moment-01-thumb.webp", caption: "[TẠM] Hà Nội, mùa đông 2016. Lần đầu tiên tụi mình đi chơi xa.", story: "[TẠM] Hôm đó trời mưa phùn cả ngày, hai đứa ngồi trong quán cà phê gần ba tiếng mà vẫn chưa hết chuyện." },
        { src: "assets/images/moment-02.webp", thumb: "assets/images/moment-02-thumb.webp", caption: "[TẠM] Bức ảnh cô ấy ghét nhất, và tụi mình thích nhất." },
        { src: "assets/images/moment-03.webp", thumb: "assets/images/moment-03-thumb.webp", caption: "[TẠM] Sinh nhật 15 tuổi." },
        { src: "assets/images/moment-04.webp", thumb: "assets/images/moment-04-thumb.webp", caption: "[TẠM] Lớp 10A, giờ ra chơi." },
        { src: "assets/images/moment-05.webp", thumb: "assets/images/moment-05-thumb.webp", caption: "[TẠM] Cổng trường, chiều thứ Sáu." },
        { src: "assets/images/moment-06.webp", thumb: "assets/images/moment-06-thumb.webp", caption: "[TẠM] Kỳ nghỉ hè đầu tiên." },
        { src: "assets/images/moment-07.webp", thumb: "assets/images/moment-07-thumb.webp", caption: "[TẠM] Biển Sầm Sơn.", story: "[TẠM] Chuyến đi không có kế hoạch gì cả, và vì thế mà nhớ mãi." }
      ]
    },
    {
      chapter: "Chương II · 2019",
      line: "[TẠM] Những năm tháng đại học, ở hai thành phố khác nhau.",
      photos: [
        { src: "assets/images/moment-08.webp", thumb: "assets/images/moment-08-thumb.webp", caption: "[TẠM] Đà Lạt, tháng 12.", story: "[TẠM] Sáng hôm đó trời lạnh, Quỳnh quấn cả cái khăn của tớ mà vẫn kêu lạnh. Tớ bấm máy đúng lúc nó đang càu nhàu." },
        { src: "assets/images/moment-09.webp", thumb: "assets/images/moment-09-thumb.webp", caption: "[TẠM] Ký túc xá, phòng 302." },
        { src: "assets/images/moment-10.webp", thumb: "assets/images/moment-10-thumb.webp", caption: "[TẠM] Tối thứ Bảy." },
        { src: "assets/images/moment-11.webp", thumb: "assets/images/moment-11-thumb.webp", caption: "[TẠM] Chợ đêm." },
        { src: "assets/images/moment-12.webp", thumb: "assets/images/moment-12-thumb.webp", caption: "[TẠM] Quán quen." },
        { src: "assets/images/moment-13.webp", thumb: "assets/images/moment-13-thumb.webp", caption: "[TẠM] Bến xe, lần tiễn nhau." },
        { src: "assets/images/moment-14.webp", thumb: "assets/images/moment-14-thumb.webp", caption: "[TẠM] Sinh nhật 18 tuổi." }
      ]
    },
    {
      chapter: "Chương III · 2022",
      line: "[TẠM] Tốt nghiệp, đi làm, và vẫn tìm được thời gian cho nhau.",
      photos: [
        { src: "assets/images/moment-15.webp", thumb: "assets/images/moment-15-thumb.webp", caption: "[TẠM] Ngày tốt nghiệp.", story: "[TẠM] Cả hội đứng chờ hơn một tiếng chỉ để chụp đúng một tấm ảnh này." },
        { src: "assets/images/moment-16.webp", thumb: "assets/images/moment-16-thumb.webp", caption: "[TẠM] Ngày đầu đi làm." },
        { src: "assets/images/moment-17.webp", thumb: "assets/images/moment-17-thumb.webp", caption: "[TẠM] Hội An." },
        { src: "assets/images/moment-18.webp", thumb: "assets/images/moment-18-thumb.webp", caption: "[TẠM] Phố cổ lúc lên đèn." },
        { src: "assets/images/moment-19.webp", thumb: "assets/images/moment-19-thumb.webp", caption: "[TẠM] Bữa tối cuối năm." },
        { src: "assets/images/moment-20.webp", thumb: "assets/images/moment-20-thumb.webp", caption: "[TẠM] Một chiều Chủ nhật." },
        { src: "assets/images/moment-21.webp", thumb: "assets/images/moment-21-thumb.webp", caption: "[TẠM] Tết 2023." }
      ]
    },
    {
      chapter: "Chương IV · Bây giờ",
      line: "[TẠM] Hai mươi lăm tuổi, và vẫn là cô ấy.",
      photos: [
        { src: "assets/images/moment-22.webp", thumb: "assets/images/moment-22-thumb.webp", caption: "[TẠM] Năm nay.", story: "[TẠM] Một năm nhiều thay đổi, nhưng nụ cười này thì không." },
        { src: "assets/images/moment-23.webp", thumb: "assets/images/moment-23-thumb.webp", caption: "[TẠM] Chuyến đi Sapa." },
        { src: "assets/images/moment-24.webp", thumb: "assets/images/moment-24-thumb.webp", caption: "[TẠM] Cà phê sáng." },
        { src: "assets/images/moment-25.webp", thumb: "assets/images/moment-25-thumb.webp", caption: "[TẠM] Góc làm việc." },
        { src: "assets/images/moment-26.webp", thumb: "assets/images/moment-26-thumb.webp", caption: "[TẠM] Mèo nhà Quỳnh." },
        { src: "assets/images/moment-27.webp", thumb: "assets/images/moment-27-thumb.webp", caption: "[TẠM] Một buổi chiều." },
        { src: "assets/images/moment-28.webp", thumb: "assets/images/moment-28-thumb.webp", caption: "[TẠM] Hoàng hôn." },
        { src: "assets/images/moment-29.webp", thumb: "assets/images/moment-29-thumb.webp", caption: "[TẠM] Tấm ảnh gần đây nhất của hai đứa.", story: "[TẠM] Và còn nhiều tấm nữa, ở những số báo sau." }
      ]
    }
  ],

  /* ---------- 04 · Words From Your People ----------
     excerpt = câu trích ngắn (1–2 dòng) hiện sẵn
     full    = toàn bộ lời chúc, hiện khi bấm "Đọc tiếp" (để trống "" nếu không có) */
  wishes: [
    { name: "[TẠM] Minh Anh", relation: "em gái", excerpt: "Cảm ơn chị vì đã luôn là người lớn nhất, kể cả khi chị cũng cần được chăm sóc.", full: "Hồi nhỏ em cứ nghĩ chị là người không bao giờ mệt. Lớn lên mới biết chị cũng có những ngày chẳng muốn nói chuyện với ai, nhưng vẫn gọi cho em hỏi đã ăn cơm chưa.\n\nSinh nhật 25, em chúc chị được nghỉ ngơi nhiều hơn, và để người khác chăm sóc mình một chút." },
    { name: "[TẠM] Thảo", relation: "bạn cấp ba", excerpt: "Mười năm rồi mà cậu vẫn cười y như hôm đầu tiên ngồi cạnh tớ.", full: "Tớ vẫn nhớ hôm đầu tiên vào lớp 10, cậu quay sang mượn bút rồi không bao giờ trả. Mười năm rồi, cảm ơn cậu vì đã ở lại.\n\nChúc mừng sinh nhật nhé, người bạn mượn bút." },
    { name: "[TẠM] Hưng", relation: "đồng nghiệp", excerpt: "Chúc mừng sinh nhật người đồng nghiệp dễ thương nhất phòng.", full: "" },
    { name: "[TẠM] Mẹ", relation: "mẹ", excerpt: "Con gái của mẹ, 25 tuổi rồi mà mẹ vẫn thấy như mới hôm qua.", full: "Mẹ không giỏi nói những lời hoa mỹ. Mẹ chỉ mong con luôn khoẻ, luôn vui, và nhớ rằng nhà mình lúc nào cũng có một chỗ cho con quay về." },
    { name: "[TẠM] Vy", relation: "bạn đại học", excerpt: "Cảm ơn bà vì đã là người bạn cùng phòng tốt nhất thế giới.", full: "Ba năm ở chung phòng, bà là người duy nhất chịu nghe tôi kể chuyện lúc hai giờ sáng. Chúc bà tuổi mới thật nhiều niềm vui." },
    { name: "[TẠM] Khoa", relation: "bạn thân", excerpt: "Tuổi mới bớt lo nghĩ lại, còn lại để tụi tớ lo.", full: "" }
  ],

  /* Video lời chúc. Dùng MỘT trong hai cách:
       src:     "assets/videos/ten-file.mp4"   (file nhỏ hơn khoảng 20 MB)
       youtube: "mã video"  (phần sau watch?v= ; nên để chế độ Không công khai) */
  videos: [
    { name: "[TẠM] Bố mẹ", duration: "0:48", poster: "assets/images/video-poster-01.webp", src: "", youtube: "" },
    { name: "[TẠM] Hội bạn đại học", duration: "1:02", poster: "assets/images/video-poster-02.webp", src: "", youtube: "" }
  ],

  /* ---------- 05 · A Letter For You ----------
     Mỗi phần tử trong paragraphs là một đoạn văn.
     Viết "✳" làm một đoạn riêng để chèn dấu ngăn cách giữa các ý.
     [TẠM] Toàn bộ lá thư dưới đây là viết thử, hãy thay bằng lời của bạn. */
  letter: {
    invitation: "Lá thư này là của tớ. Mở ra khi cậu sẵn sàng nhé.",
    greeting: "Gửi Quỳnh",
    paragraphs: [
      "Hai mươi lăm tuổi rồi đấy. Tớ đã nghĩ rất lâu xem nên viết gì, rồi nhận ra điều tớ muốn nói nhất lại đơn giản nhất: cảm ơn cậu vì đã ở đây.",
      "Cảm ơn những buổi tối nói chuyện đến quên giờ, những lần cậu đến mà không cần tớ phải gọi, và cả những lần cậu chỉ im lặng ngồi cạnh.",
      "✳",
      "Năm nay, tớ mong cậu được đối xử dịu dàng như cách cậu vẫn đối xử với mọi người. Mong cậu bớt lo những chuyện không phải của mình, và dành nhiều thời gian hơn cho những thứ làm cậu vui.",
      "Còn tớ, tớ vẫn sẽ ở đây. Như mọi năm."
    ],
    signOff: "Thương cậu,",
    signature: "Long"
  },

  /* ---------- 06 · Until Next Year ---------- */
  ending: {
    photo: "assets/images/ending.webp",
    alt: "Ảnh kỷ niệm của hai đứa",
    focus: "50% 50%",
    headline: ["Happy", "Birthday!"],
    closing: "Hẹn cậu ở số tiếp theo. Tớ vẫn sẽ ở đây.",
    replay: "Đọc lại từ đầu"
  }
};
