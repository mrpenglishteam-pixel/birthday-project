#!/usr/bin/env python3
"""
Nén ảnh cho website (A Little Space For You).

Cách dùng:
  1. Cài Pillow một lần:      pip install Pillow
     (ảnh .HEIC của iPhone:   pip install pillow-heif)
  2. Đặt ảnh gốc vào thư mục  anh-goc/  (cùng cấp với index.html)
  3. Chạy:                    python3 tools/optimize_images.py
     hoặc chỉ định thư mục:   python3 tools/optimize_images.py duong/dan/thu-muc-anh

Kết quả: mỗi ảnh tạo 2 file trong assets/images/
  ten-anh.webp        cạnh dài 1600px (xem toàn màn hình)
  ten-anh-thumb.webp  cạnh dài 800px  (hiển thị trên trang)
và in ra sẵn các dòng để dán vào js/content.js.
Ảnh được xoay đúng chiều theo thông tin của điện thoại và xoá thông tin vị trí (GPS).
"""
import re
import sys
import unicodedata
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:
    sys.exit("Chưa có Pillow. Chạy:  pip install Pillow")

try:
    import pillow_heif  # type: ignore
    pillow_heif.register_heif_opener()
except ImportError:
    pass

ROOT = Path(__file__).resolve().parent.parent
SRC = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "anh-goc"
OUT = ROOT / "assets" / "images"
EXTS = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".heif", ".tif", ".tiff"}
SIZES = [("", 1600, 80), ("-thumb", 800, 78)]


def slug(name: str) -> str:
    name = unicodedata.normalize("NFD", name).replace("đ", "d").replace("Đ", "D")
    name = "".join(c for c in name if unicodedata.category(c) != "Mn")
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-") or "anh"


def main() -> None:
    if not SRC.is_dir():
        sys.exit(f"Không tìm thấy thư mục ảnh: {SRC}\nHãy tạo thư mục 'anh-goc' và bỏ ảnh vào đó.")
    files = sorted(p for p in SRC.iterdir() if p.suffix.lower() in EXTS)
    if not files:
        sys.exit(f"Không có ảnh nào trong {SRC}")
    OUT.mkdir(parents=True, exist_ok=True)
    lines, total = [], 0
    for path in files:
        try:
            with Image.open(path) as im:
                im = ImageOps.exif_transpose(im).convert("RGB")
                base = slug(path.stem)
                for suffix, edge, quality in SIZES:
                    copy = im.copy()
                    copy.thumbnail((edge, edge), Image.LANCZOS)
                    target = OUT / f"{base}{suffix}.webp"
                    copy.save(target, "WEBP", quality=quality, method=6)
                    total += target.stat().st_size
            lines.append(
                f'        {{ src: "assets/images/{base}.webp", thumb: "assets/images/{base}-thumb.webp", caption: "" }},'
            )
            print(f"  ✓ {path.name}  →  {base}.webp")
        except Exception as exc:  # keep going on a bad file
            print(f"  ✗ {path.name}: {exc}")
    print(f"\nXong {len(lines)} ảnh, tổng {total / 1024 / 1024:.1f} MB.\n")
    print("Dán các dòng dưới đây vào phần photos: [ ... ] của chương tương ứng trong js/content.js:\n")
    print("\n".join(lines))


if __name__ == "__main__":
    main()
