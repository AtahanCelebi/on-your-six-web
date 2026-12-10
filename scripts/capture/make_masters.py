"""Builds the website's image masters (WebP q90, at most 2400 px wide) from real game captures.

Usage (from the repository root):
    python website/scripts/capture/make_masters.py <capture_dir> [name ...]

<capture_dir> holds the PNGs made with tools/capture.gd and cap_backdrop.gd (see website/ASSET_MANIFEST.md
for the exact commands). Sources under docs/ are existing project captures. Pass names to rebuild only those.
Needs Pillow. Writes to website/src/assets/media/.
"""
import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[3]
OUT = ROOT / "website" / "src" / "assets" / "media"

if len(sys.argv) < 2:
    sys.exit(__doc__)
CAP = Path(sys.argv[1])

# name: (source, crop box or None). "cap:" = capture dir, otherwise a path relative to the repository root.
JOBS = {
    "hero-armored-entry": ("cap:hero_c.png", (0, 0, 2560, 930)),
    "intro-arrival": ("cap:hero_a.png", (0, 0, 2560, 930)),
    "plan-stack-and-breach": ("cap:squad_top.png", None),
    "plan-flashbang-throw": ("cap:plan_mid.png", None),
    "plan-turn-one-overview": ("cap:plan_top.png", None),
    "resolve-breached": ("cap:breach_close.png", None),
    "resolve-entry": ("cap:play2.png", None),
    "hostage-taker": ("cap:hostage_close.png", None),
    "hostage-flashbang": ("cap:flash.png", None),
    "squad-stacked": ("cap:squad_persp.png", None),
    "hud-planning": ("docs/screens/i18n/mission_hud_en_2400x1080.png", None),
    "hud-resolving": ("docs/screens/i18n/mission_replay_en_2400x1080.png", None),
    "menu-main": ("docs/screens/i18n/main_menu_en_2400x1080.png", None),
    "menu-campaign-map": ("docs/screens/i18n/campaign_map_en_2400x1080.png", None),
    "menu-briefing": ("docs/screens/i18n/mission_briefing_en_2400x1080.png", None),
    "menu-debrief": ("docs/screens/i18n/mission_debrief_en_2400x1080.png", None),
    "hero-night-street": ("cap:backdrop_0.png", None),
    "cta-night-street": ("cap:backdrop_2.png", None),
    "cine-side": ("docs/benchmark/cine/side_staged_2400x1080.png", None),
    "cine-low-wide": ("docs/benchmark/cine/low_wide_staged_2400x1080.png", None),
    "cine-shoulder": ("docs/benchmark/cine/shoulder_staged_2400x1080.png", None),
    "cine-reverse": ("docs/benchmark/cine/reverse_real_2400x1080.png", None),
}

only = set(sys.argv[2:])
for name, (src, box) in JOBS.items():
    if only and name not in only:
        continue
    path = CAP / src[4:] if src.startswith("cap:") else ROOT / src
    im = Image.open(path).convert("RGB")
    if box:
        im = im.crop(box)
    if im.width > 2400:
        im = im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)
    im.save(OUT / f"{name}.webp", "WEBP", quality=90, method=6)
    print(name, im.size)
