# Asset manifest

Every file the site shows, where it came from and under what terms. All images are captured from the game's own Godot build
(4.7.2, mobile renderer) on 2026-12-10, or were already in the repository as project captures. Nothing is painted over,
mocked up or taken from stock libraries.

## Licence position

The screenshots show the game, so they contain third-party assets that ship inside it: Adobe Mixamo characters and
animations (Mixamo terms allow use in games; raw files may not be redistributed) and Kenney Furniture Kit (CC0). Showing
gameplay screenshots of a game that uses them is normal promotional use; the site never distributes the raw models, textures
or animation files. Everything else in the frames (levels, materials, gear, interface, icon) is made for the project.
Full register: `docs/ASSET_LICENSES.md`.

**Not used on the site:** any game audio. ElevenLabs sound effects may not be distributed on their own and the music licence
is limited to the game itself. No Kevin Iglesias or Quaternius assets appear (they are excluded from the game exports too).

## How the images were made

Masters are WebP, quality 90, at most 2400 px wide, in `src/assets/media/`. Astro generates AVIF and WebP variants at build
time; the masters are never served directly except as the lightbox's full-size WebP.

Captures, from the repository root (`$GODOT` = `Godot_v4.7.2-stable_win64_console.exe`, `$O` = an output folder,
`$M` = `scene=res://scenes/mission/tactical_mission.tscn`):

```bash
# Mission views: tools/capture.gd counts physics frames, then saves the viewport
$GODOT --path . --resolution 1920x1080 --script res://tools/capture.gd -- $O/plan_top.png 90 $M demo
$GODOT --path . --resolution 1920x1080 --script res://tools/capture.gd -- $O/play2.png 90 $M demo play=2 cam=persp
$GODOT --path . --resolution 1920x1080 --script res://tools/capture.gd -- $O/squad_persp.png 90 $M demo cam=persp focus=16.5,14.5,7
$GODOT --path . --resolution 1920x1080 --script res://tools/capture.gd -- $O/squad_top.png 90 $M demo focus=16.5,13.5,8
$GODOT --path . --resolution 1920x1080 --script res://tools/capture.gd -- $O/hostage_close.png 90 $M reveal focus=15.5,5,8
$GODOT --path . --resolution 1920x1080 --script res://tools/capture.gd -- $O/breach_close.png 90 $M demo play=1 focus=16,11,9
$GODOT --path . --resolution 1920x1080 --script res://tools/capture.gd -- $O/plan_mid.png 90 $M demo focus=14,10,16
$GODOT --path . --resolution 1920x1080 --script res://tools/capture.gd -- $O/flash.png 90 $M scenario=flashblind play=1
# Opening sequence, frozen at 1.2 s and 1.9 s (window clamps to 2560x1063 on a 1440p screen)
$GODOT --path . --resolution 2560x1440 --script res://tools/capture.gd -- $O/hero_a.png 300 $M intro=freeze:1.2
$GODOT --path . --resolution 2560x1440 --script res://tools/capture.gd -- $O/hero_c.png 300 $M intro=freeze:1.9
# Main-menu night street without the menu (moods 0 and 2)
$GODOT --path . --resolution 2560x1080 --script "<repo>/website/scripts/capture/cap_backdrop.gd" -- $O/backdrop_0.png 240 0
$GODOT --path . --resolution 2560x1080 --script "<repo>/website/scripts/capture/cap_backdrop.gd" -- $O/backdrop_2.png 240 2
# Masters
python website/scripts/capture/make_masters.py $O
```

Running a fresh worktree needs one `godot --headless --path . --import` first; it may add a uid to
`default_bus_layout.tres`, which should be reverted.

## Images

| File (`src/assets/media/`) | Size | Source | Shown on |
|---|---|---|---|
| `hero-night-street.webp` | 2400×997 | Main menu backdrop, mood 0, no UI | Home hero, `public/og-default.jpg` |
| `cta-night-street.webp` | 2400×997 | Main menu backdrop, mood 2, no UI | Closing section (home, gameplay) |
| `plan-stack-and-breach.webp` | 1920×1063 | Mission 01 demo plan, turn 1, top view | Home, gameplay, media, press |
| `plan-flashbang-throw.webp` | 1920×1063 | Mission 01 demo plan, turn 1 | Home, media |
| `plan-turn-one-overview.webp` | 1920×1063 | Mission 01 demo plan, turn 1, whole house | Gameplay, media |
| `hud-planning.webp` | 2400×1063 | `docs/screens/i18n/mission_hud_en_2400x1080.png` | Gameplay, media |
| `resolve-breached.webp` | 1920×1063 | Demo plan, turn 1 resolving | Home, gameplay, media, press |
| `resolve-entry.webp` | 1920×1063 | Demo plan, turns 1 to 2, perspective | Gameplay, media |
| `hud-resolving.webp` | 2400×1063 | `docs/screens/i18n/mission_replay_en_2400x1080.png` | Media |
| `hostage-taker.webp` | 1920×1063 | Hostage room, map revealed for the capture | Home, gameplay, media, press |
| `hostage-flashbang.webp` | 1920×1063 | Flashbang scenario | Media |
| `squad-stacked.webp` | 1920×1063 | Squad stacked at the entry, perspective | Media, press |
| `intro-arrival.webp` | 2400×872 | Opening sequence at 1.2 s, cropped | Home, media |
| `hero-armored-entry.webp` | 2400×872 | Opening sequence at 1.9 s, cropped | Media |
| `cine-side.webp` | 2400×1063 | `docs/benchmark/cine/side_staged_2400x1080.png` | Home, media, press |
| `cine-low-wide.webp` | 2400×1063 | `docs/benchmark/cine/low_wide_staged_2400x1080.png` | Media |
| `cine-shoulder.webp` | 2400×1063 | `docs/benchmark/cine/shoulder_staged_2400x1080.png` | Gameplay, media |
| `cine-reverse.webp` | 2400×1063 | `docs/benchmark/cine/reverse_real_2400x1080.png` | Gameplay, media |
| `menu-main.webp` | 2400×1063 | `docs/screens/i18n/main_menu_en_2400x1080.png` | Media |
| `menu-campaign-map.webp` | 2400×1063 | `docs/screens/i18n/campaign_map_en_2400x1080.png` | Home, media, press |
| `menu-briefing.webp` | 2400×1063 | `docs/screens/i18n/mission_briefing_en_2400x1080.png` | Media |
| `menu-debrief.webp` | 2400×1063 | `docs/screens/i18n/mission_debrief_en_2400x1080.png` | Gameplay, media |

The 2400×1063 files were cropped from 2400×1080 captures by the capture window. Cinematic frames are the older captures
without subtitles; newer ones have the subtitle burned in and are not used. "Tap to skip" was cropped out of the opening
sequence frames. Alt text and captions are in `src/data/media.ts` and describe only what is visible.

## Files in `public/`

| File | Source | Licence |
|---|---|---|
| `favicon.ico`, `favicon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` | Downscaled from `assets/icons/icon_1024.png` (made by `tools/make_icon.gd`) | Project-owned |
| `og-default.jpg` | 1200×630 crop of `hero-night-street` | Project capture |

## Fonts

Self-hosted from npm, bundled at build time; no font CDN.

| Font | Package | Licence |
|---|---|---|
| Saira (variable width and weight) | `@fontsource-variable/saira` | SIL Open Font License 1.1 |
| IBM Plex Sans (variable weight) | `@fontsource-variable/ibm-plex-sans` | SIL Open Font License 1.1 |

## Adding an image

1. Capture it from the game with `tools/capture.gd` (or `cap_backdrop.gd`) and add a job to `make_masters.py`.
2. Add a `MediaItem` to `src/data/media.ts` with an alt text that describes what is visible and a caption that says what
   is happening. Never add text over the image.
3. Add a row to this table. If the frame shows a new third-party asset, check `docs/ASSET_LICENSES.md` first.
