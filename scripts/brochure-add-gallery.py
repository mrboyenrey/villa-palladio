"""Add a fourth page of photography to the Villa Palladio window card.

The client's card stops at three pages. Rather than invent a layout, this page
reuses page 2's exact geometry — one large photograph over a two-by-two grid,
same margins, same gutters — and replaces the five images with fresh ones, then
re-labels the page. Everything else (rules, header, paper) is the card's own.

Each replacement is centre-cropped to the aspect ratio of the frame it fills, so
nothing is squashed.

Usage: python scripts/brochure-add-gallery.py
Requires: pip install pymupdf pillow
"""
import pathlib

import pymupdf
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
CARD = ROOT / "Villa-Palladio-Window-Card.pdf"
OUT = ROOT / "Villa-Palladio-Window-Card-4pp.pdf"
MEDIA = ROOT / "public" / "media"
TMP = ROOT / "print" / "img" / "_page4"

# The five photographs for the new page, in the order the frames appear.
PHOTOS = ["pv030", "pv036", "pv044", "pv016", "pv056"]

LABEL = "GALLERY \u00b7 04"
TRACK = 2.2
LABEL_SIZE = 6.3

if not CARD.exists():
    raise SystemExit(f"card not found: {CARD}")

TMP.mkdir(parents=True, exist_ok=True)

doc = pymupdf.open(CARD)

# page 2 carries the geometry we want; copy it into the document as page 4
source_doc = pymupdf.open(CARD)
doc.insert_pdf(source_doc, from_page=1, to_page=1)
source_doc.close()
page = doc[-1]

frames = sorted(
    (tuple(info["bbox"]), info["xref"]) for info in page.get_image_info(xrefs=True)
)

if len(frames) != len(PHOTOS):
    raise SystemExit(f"expected {len(PHOTOS)} frames on the template page, found {len(frames)}")

# crop each photo to the aspect of its frame before placing it
prepared = []
for (bbox, _xref), slug in zip(frames, PHOTOS):
    source = MEDIA / f"{slug}-2000.webp"
    if not source.exists():
        raise SystemExit(f"missing photo: {source}")

    width, height = bbox[2] - bbox[0], bbox[3] - bbox[1]
    target = width / height

    with Image.open(source) as im:
        im = im.convert("RGB")
        w, h = im.size
        if w / h > target:  # too wide: trim the sides
            new_w = int(round(h * target))
            im = im.crop(((w - new_w) // 2, 0, (w + new_w) // 2, h))
        else:  # too tall: trim top and bottom
            new_h = int(round(w / target))
            im = im.crop((0, (h - new_h) // 2, w, (h + new_h) // 2))
        im = im.resize((int(width * 4), int(height * 4)), Image.LANCZOS)

        out = TMP / f"{slug}.jpg"
        im.save(out, "JPEG", quality=88, optimize=True)
        prepared.append(out)

# drop the template's photographs, then place the new ones in the same frames
for bbox, _xref in frames:
    page.add_redact_annot(pymupdf.Rect(bbox), fill=False)
page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_REMOVE)

for (bbox, _xref), image in zip(frames, prepared):
    page.insert_image(pymupdf.Rect(bbox), filename=str(image))

# re-label the page: clear the old "EXTERIOR · 02" and track the new label
label_zones = []
for block in page.get_text("dict")["blocks"]:
    if block["type"] != 0:
        continue
    for line in block["lines"]:
        for span in line["spans"]:
            if span["bbox"][1] < 48 and span["bbox"][0] > 400:
                label_zones.append(pymupdf.Rect(span["bbox"]))

if label_zones:
    zone = label_zones[0]
    for rect in label_zones[1:]:
        zone |= rect
    page.add_redact_annot(zone, fill=False)
    page.apply_redactions()

right = page.rect.width - 34
x = right - (len(LABEL) * (LABEL_SIZE * 0.62) + (len(LABEL) - 1) * TRACK)
for char in LABEL:
    page.insert_text(
        (x, 39.5),
        char,
        fontsize=LABEL_SIZE,
        fontname="helv",
        color=(0, 0, 0),
    )
    x += pymupdf.get_text_length(char, fontname="helv", fontsize=LABEL_SIZE) + TRACK

doc.save(OUT, garbage=4, deflate=True)
pages = doc.page_count
doc.close()

print(f"wrote {OUT.name}: {pages} pages, {OUT.stat().st_size / (1024 * 1024):.2f} MB")
print(f"  new page uses {len(PHOTOS)} photographs: {', '.join(PHOTOS)}")
