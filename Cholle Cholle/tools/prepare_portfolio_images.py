"""Extract existing portfolio images without modifying their source files.

Requires Pillow. Run from any directory. Records provenance and SHA-256 hashes.
"""
from hashlib import sha256
from io import BytesIO
import json
from pathlib import Path
import posixpath
from zipfile import ZipFile
import xml.etree.ElementTree as ET

from PIL import Image, ImageDraw

PORTFOLIO = Path(__file__).resolve().parents[1]
ROOT = PORTFOLIO.parent
OUT = PORTFOLIO / "assets/images"
DECK = PORTFOLIO / "assets/C101_쫄래쫄래 서비스_260810_찐최종.pptx"
SELECTION = [
    ("ppt/media/image30.png", "01-project/system-architecture.png", "팀 전체 시스템 구조", [46]),
    ("ppt/media/image2.png", "01-project/project-mascot.png", "프로젝트 소개용 캐릭터", [1]),
    ("ppt/media/image26.png", "02-slam/rviz-map.png", "발표자료의 RViz 지도 화면", [34]),
    ("ppt/media/image25.gif", "03-reference/slam-illustration.gif", "SLAM 설명용 참고 GIF; 외부 자막과 워터마크가 있어 프로젝트 시연 증빙에서 제외", [34]),
    ("ppt/media/image20.png", "02-slam/lidar-product.png", "LiDAR 제품 설명용 이미지", [23, 24, 34]),
]


def metadata(path, source, source_bytes, operation, **extra):
    with Image.open(path) as im:
        return dict(file=path.relative_to(OUT).as_posix(), source=source,
                    operation=operation, width=im.width, height=im.height,
                    frames=getattr(im, "n_frames", 1),
                    source_sha256=sha256(source_bytes).hexdigest(),
                    output_sha256=sha256(path.read_bytes()).hexdigest(), **extra)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    records = []
    with ZipFile(DECK) as archive:
        for media, target, caption, slides in SELECTION:
            for slide in slides:
                rels = ET.fromstring(archive.read(f"ppt/slides/_rels/slide{slide}.xml.rels"))
                targets = [posixpath.normpath(posixpath.join("ppt/slides", r.attrib["Target"]))
                           for r in rels if r.attrib.get("TargetMode") != "External"]
                assert media in targets, (slide, media)
            raw = archive.read(media)
            dest = OUT / target
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(raw)
            records.append(metadata(dest, DECK.relative_to(ROOT).as_posix() + "::" + media,
                                    raw, "byte-for-byte extraction", caption=caption, slides=slides))
    for source, target, caption in [
        (PORTFOLIO / "assets/laptop-maps/library_map.pgm", "02-slam/laptop-library-map.png", "노트북 지도 보존본"),
        (ROOT / "maps/library_v3.pgm", "02-slam/jetson-library-v3.png", "Jetson 최종 사용 지도 보존본"),
    ]:
        raw = source.read_bytes()
        dest = OUT / target
        with Image.open(BytesIO(raw)) as im:
            im.save(dest)
            with Image.open(dest) as converted:
                assert im.size == converted.size and im.tobytes() == converted.tobytes()
        records.append(metadata(dest, source.relative_to(ROOT).as_posix(), raw,
                                "PGM to PNG; identical pixel values and dimensions", caption=caption))
    sheet = Image.new("RGB", (1200, 300 * ((len(records) + 2) // 3)), "#f0f2f5")
    draw = ImageDraw.Draw(sheet)
    for i, record in enumerate(records):
        x, y = (i % 3) * 400, (i // 3) * 300
        with Image.open(OUT / record["file"]) as im:
            thumb = im.convert("RGBA")
            thumb.thumbnail((380, 250))
            sheet.paste(thumb, (x + (400 - thumb.width) // 2, y + 32), thumb)
        draw.text((x + 10, y + 10), f'{i+1:02d} {Path(record["file"]).name}', fill="#20242a")
    sheet.save(OUT / "selected-preview.jpg", quality=92)
    (OUT / "manifest.json").write_text(json.dumps({
        "prepared_on": "2026-11-26", "source_deck_sha256": sha256(DECK.read_bytes()).hexdigest(),
        "images": records,
        "preview": "selected-preview.jpg is an index thumbnail, not an original evidence image",
    }, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(json.dumps({"images": len(records), "output": str(OUT)}, ensure_ascii=False))


if __name__ == "__main__":
    main()
