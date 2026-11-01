"""Imports the Pausa Instagram export (DATA/) into the site.

Usage (from the project root):  python3 scripts/import_media.py

Writes:
  public/media/photos/<slug>-<width>.webp   photos at 720w and 1080w
  public/media/videos/<slug>.mp4            H.264, 540x960, muted (no audio track); feed tiles are far smaller
  public/media/videos/<slug>-poster.webp    first-second frame, shown before playback
  src/data/media.ts                         typed manifest the components import

DATA/ is git-ignored; the optimised copies in public/ are what ship.
"""
import glob
import json
import os
import re
import subprocess

from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(ROOT, "DATA")
PHOTO_OUT = os.path.join(ROOT, "public", "media", "photos")
VIDEO_OUT = os.path.join(ROOT, "public", "media", "videos")
MANIFEST = os.path.join(ROOT, "src", "data", "media.ts")

# Curated feed: export stem -> (kind, alt text).
FEED = {
    "2026-10-27_13-22-01_UTC": ("video", "Espresso pouring into a glass, shot in the café"),
    "2026-10-30_16-19-16_UTC": ("video", "A latte on a table beside a window at Pausa"),
    "2026-10-29_12-49-18_UTC": ("video", "Pausa café exterior, Baner–Balewadi"),
    "2026-10-14_12-59-34_UTC": ("photo", "Latte art in a ceramic cup"),
    "2026-10-19_05-36-42_UTC_2": ("photo", "Iced coffee poured over ice in a glass"),
    "2026-10-23_08-45-57_UTC": ("photo", "A matcha latte in a clear cup"),
    "2026-10-27_06-43-44_UTC_2": ("photo", "Barista pouring steamed milk into a latte"),
    "2026-10-13_13-12-03_UTC": ("photo", "Neapolitan pizza with blistered crust"),
    "2026-10-26_11-09-11_UTC_1": ("photo", "Pizza with cheese and toppings"),
    "2026-10-24_08-35-40_UTC": ("photo", "Pastry dessert on a plate"),
    "2026-10-12_13-30-20_UTC": ("video", "Coffee being brewed as a close-up"),
    "2026-10-13_13-15-16_UTC": ("video", "Tiramisu and coffee served at the café"),
}

# Photos for the home hero's cursor image trail (six, matching the stock set).
TRAIL = {
    "2026-10-14_12-59-34_UTC",
    "2026-10-19_05-36-42_UTC_2",
    "2026-10-23_08-45-57_UTC",
    "2026-10-27_06-43-44_UTC_2",
    "2026-10-13_13-12-03_UTC",
    "2026-10-24_08-35-40_UTC",
}

PHOTO_WIDTHS = (720, 1080)


def slug_for(stem: str) -> str:
    """2026-10-14_12-59-34_UTC_2 -> 2026-10-14-125934-2"""
    match = re.match(r"(\d{4}-\d{2}-\d{2})_(\d{2})-(\d{2})-(\d{2})_UTC(?:_(\d+))?$", stem)
    if not match:
        raise ValueError(f"unexpected export name: {stem}")
    day, hh, mm, ss, n = match.groups()
    return f"{day}-{hh}{mm}{ss}" + (f"-{n}" if n else "")


def convert_photo(source: str, slug: str) -> dict:
    os.makedirs(PHOTO_OUT, exist_ok=True)
    image = Image.open(source).convert("RGB")
    ratio = image.height / image.width
    widths = {}
    for width in PHOTO_WIDTHS:
        if image.width < width:
            continue  # never upscale
        resized = image.resize((width, round(width * ratio)), Image.LANCZOS)
        resized.save(os.path.join(PHOTO_OUT, f"{slug}-{width}.webp"), "WEBP", quality=80, method=6)
        widths[width] = f"/media/photos/{slug}-{width}.webp"
    return {"widths": widths, "width": image.width, "height": image.height}


def convert_video(source: str, slug: str) -> dict:
    os.makedirs(VIDEO_OUT, exist_ok=True)
    mp4 = os.path.join(VIDEO_OUT, f"{slug}.mp4")
    subprocess.run(
        ["ffmpeg", "-v", "error", "-y", "-i", source,
         "-vf", "scale=540:960:force_original_aspect_ratio=decrease",
         "-c:v", "libx264", "-preset", "slow", "-crf", "30", "-pix_fmt", "yuv420p",
         "-an", "-movflags", "+faststart", mp4],
        check=True,
    )
    frame = os.path.join(VIDEO_OUT, f"{slug}-poster.png")
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "1", "-i", source,
                    "-frames:v", "1", frame], check=True)
    poster = os.path.join(VIDEO_OUT, f"{slug}-poster.webp")
    with Image.open(frame) as im:
        width, height = im.size
        im.convert("RGB").resize((540, 960), Image.LANCZOS).save(poster, "WEBP", quality=78)
    os.remove(frame)
    return {"src": f"/media/videos/{slug}.mp4", "poster": f"/media/videos/{slug}-poster.webp",
            "width": width, "height": height}


def build() -> list[dict]:
    photos = {os.path.basename(p)[:-4]: p for p in glob.glob(os.path.join(SOURCE, "*.jpg"))
              if "profile_pic" not in p}
    videos = {os.path.basename(p)[:-4]: p for p in glob.glob(os.path.join(SOURCE, "*.mp4"))}
    items = []

    for stem, (kind, alt) in FEED.items():
        slug = slug_for(stem)
        if kind == "video":
            items.append({"id": slug, "kind": "video", "alt": alt, "inFeed": True,
                          **convert_video(videos[stem], slug)})
        else:
            items.append({"id": slug, "kind": "photo", "alt": alt, "inFeed": True,
                          "trail": stem in TRAIL, **convert_photo(photos[stem], slug)})

    # Every other photo stays in the library so the feed can change without re-importing.
    for stem, source in photos.items():
        if stem not in FEED:
            items.append({"id": slug_for(stem), "kind": "photo", "alt": "Pausa Café",
                          "inFeed": False, "trail": False, **convert_photo(source, slug_for(stem))})
    return items


def write_manifest(items: list[dict]) -> None:
    body = json.dumps(items, indent=2, ensure_ascii=False)
    out = (
        "// Generated by scripts/import_media.py from the Pausa Instagram export.\n"
        "// Re-run the script rather than editing this file.\n\n"
        "export interface MediaItem {\n"
        "  id: string;\n"
        '  kind: "photo" | "video";\n'
        "  alt: string;\n"
        "  inFeed: boolean;\n"
        "  trail?: boolean;\n"
        "  width: number;\n"
        "  height: number;\n"
        "  /** photos: available widths -> url */\n"
        "  widths?: Record<number, string>;\n"
        "  /** videos */\n"
        "  src?: string;\n"
        "  poster?: string;\n"
        "}\n\n"
        f"export const media: MediaItem[] = {body};\n\n"
        "/** Photos for the home hero's cursor trail. */\n"
        "export const trailPhotos = media.filter((m) => m.trail);\n\n"
        "/** The curated feed shown on the home page. */\n"
        "export const feedItems = media.filter((m) => m.inFeed);\n"
    )
    with open(MANIFEST, "w", encoding="utf-8") as f:
        f.write(out)


if __name__ == "__main__":
    items = build()
    write_manifest(items)
    counts = {}
    for item in items:
        counts[item["kind"]] = counts.get(item["kind"], 0) + 1
    print(f"wrote {MANIFEST}: {len(items)} items {counts}")
