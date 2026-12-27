# -*- coding: utf-8 -*-
"""生成 PWA 图标 icon-192.png / icon-512.png（依赖 Pillow）。
用法：python tools/make_icons.py
"""
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

SIZE = 512
OUT = Path(__file__).resolve().parent.parent / "assets"
OUT.mkdir(parents=True, exist_ok=True)


def s(*values):
    """把 64 单位的设计稿坐标放大到 512。"""
    return [round(v * SIZE / 64) for v in values]


def line(draw, points, fill, width):
    pts = [tuple(s(x, y)) for x, y in points]
    draw.line(pts, fill=fill, width=round(width * SIZE / 64), joint="curve")
    for x, y in pts:
        r = width * SIZE / 64 / 2
        draw.ellipse((x - r, y - r, x + r, y + r), fill=fill)


def build():
    # 渐变底
    y, x = np.mgrid[0:SIZE, 0:SIZE].astype(np.float32)
    t = ((x + y) / (2 * (SIZE - 1)))[..., None]
    c1 = np.array([91, 140, 255], dtype=np.float32)
    c2 = np.array([29, 78, 216], dtype=np.float32)
    arr = (c1 * (1 - t) + c2 * t).astype(np.uint8)
    gradient = Image.fromarray(arr, "RGB").convert("RGBA")

    # 圆角遮罩（用抗锯齿蒙版再缩放）
    mask = Image.new("L", (SIZE * 2, SIZE * 2), 0)
    ImageDraw.Draw(mask).rounded_rectangle(
        (0, 0, SIZE * 2 - 1, SIZE * 2 - 1), radius=112 * 2, fill=255
    )
    mask = mask.resize((SIZE, SIZE), Image.LANCZOS)

    img = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    img.paste(gradient, (0, 0), mask)
    draw = ImageDraw.Draw(img)

    WHITE = (255, 255, 255, 255)
    LIGHT = (191, 219, 254, 255)
    PALE = (207, 224, 255, 255)
    NAVY = (29, 78, 216, 255)

    # 水柱
    line(draw, [(26, 17), (20, 9)], PALE, 2.4)
    line(draw, [(26, 17), (32, 9)], PALE, 2.4)
    line(draw, [(26, 17), (27, 5)], PALE, 2.4)

    # 尾巴
    draw.polygon(
        [tuple(s(46, 34)), tuple(s(60, 25)), tuple(s(58, 36)),
         tuple(s(60, 47)), tuple(s(46, 38))],
        fill=LIGHT,
    )

    # 身体
    body = s(8, 19, 50, 51)
    draw.ellipse((body[0], body[1], body[2], body[3]), fill=WHITE)

    # 鳍
    draw.polygon(
        [tuple(s(29, 43)), tuple(s(35, 47)), tuple(s(40, 45)), tuple(s(36, 41))],
        fill=LIGHT,
    )

    # 眼睛
    cx, cy = s(24, 33)
    r = round(2.4 * SIZE / 64)
    draw.ellipse((cx - r, cy - r, cx + r, cy + r), fill=NAVY)
    gx, gy = s(24.8, 32.2)
    gr = max(1, round(0.8 * SIZE / 64))
    draw.ellipse((gx - gr, gy - gr, gx + gr, gy + gr), fill=WHITE)

    # 微笑
    smile = s(27, 32, 38, 41)
    draw.arc(
        (smile[0], smile[1], smile[2], smile[3]),
        start=25, end=155,
        fill=(147, 180, 245, 255),
        width=round(1.8 * SIZE / 64),
    )

    for size in (192, 512):
        img.resize((size, size), Image.LANCZOS).save(OUT / f"icon-{size}.png")
    print("icons written to", OUT)


if __name__ == "__main__":
    build()
