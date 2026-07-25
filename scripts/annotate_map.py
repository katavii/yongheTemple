#!/usr/bin/env python3
"""在地图插画上标注殿堂名称（位于建筑上方）。"""

from __future__ import annotations

import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parents[1]
TEMPLES_TS = ROOT / "data" / "temples.ts"
INPUT_IMAGE = ROOT / "assets" / "images" / "树木写实化.png"
OUTPUT_IMAGE = ROOT / "assets" / "images" / "树木写实化.png"
FONT_PATH = "/System/Library/Fonts/STHeiti Medium.ttc"


def parse_temples() -> list[dict]:
    content = TEMPLES_TS.read_text(encoding="utf-8")
    pattern = (
        r"shortName: '([^']+)'.*?"
        r"hotspot\(([\d.]+), ([\d.]+), ([\d.]+), ([\d.]+)\)"
    )
    temples = []
    for name, cx, cy, w, h in re.findall(pattern, content, re.DOTALL):
        temples.append(
            {
                "name": name,
                "cx": float(cx),
                "cy": float(cy),
                "w": float(w),
                "h": float(h),
            }
        )
    return temples


def rounded_rect(
    draw: ImageDraw.ImageDraw,
    box: tuple[int, int, int, int],
    radius: int,
    fill: tuple[int, int, int, int],
    outline: tuple[int, int, int, int] | None = None,
    width: int = 1,
) -> None:
    draw.rounded_rectangle(box, radius=radius, fill=fill, outline=outline, width=width)


def draw_label(
    draw: ImageDraw.ImageDraw,
    font: ImageFont.FreeTypeFont,
    text: str,
    cx: float,
    top_y: float,
) -> None:
    pad_x, pad_y = 14, 8
    bbox = draw.textbbox((0, 0), text, font=font)
    text_w = bbox[2] - bbox[0]
    text_h = bbox[3] - bbox[1]
    label_w = text_w + pad_x * 2
    label_h = text_h + pad_y * 2
    x0 = int(cx - label_w / 2)
    y0 = int(top_y - label_h - 6)
    x1 = x0 + label_w
    y1 = y0 + label_h

    rounded_rect(
        draw,
        (x0, y0, x1, y1),
        radius=10,
        fill=(255, 255, 255, 230),
        outline=(212, 197, 176, 255),
        width=2,
    )
    draw.text(
        (x0 + pad_x, y0 + pad_y - bbox[1]),
        text,
        font=font,
        fill=(44, 36, 25, 255),
    )


def annotate() -> None:
    temples = parse_temples()
    image = Image.open(INPUT_IMAGE).convert("RGBA")
    width, height = image.size
    overlay = Image.new("RGBA", image.size, (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)
    font = ImageFont.truetype(FONT_PATH, 28, index=0)

    for temple in temples:
        cx = temple["cx"] * width
        top_y = (temple["cy"] - temple["h"] / 2) * height
        draw_label(draw, font, temple["name"], cx, top_y)

    result = Image.alpha_composite(image, overlay).convert("RGB")
    result.save(OUTPUT_IMAGE, quality=95)
    print(f"已标注 {len(temples)} 处殿堂 -> {OUTPUT_IMAGE}")


if __name__ == "__main__":
    annotate()
