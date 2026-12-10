# Content inventory

Every page, what is on it, and where its facts come from. Checked against the repository on 2026-12-10 (build 0.1.0).
"Config" means `src/config/site.ts`; "game data" means `src/data/game.ts`.

## Placeholders and unknowns

These are deliberately empty. The site shows "Not announced yet" or a visible notice instead of inventing a value.

| Item | Where it is set | Current value | Shown as |
|---|---|---|---|
| Final game name | config `title`, `isWorkingTitle` | Pointman Tactics, final (decided by the developer 2026-12-11) | Wordmark, titles, press fact sheet; the "Working title" label is off |
| Developer name | config `developer`, `developerNote` | Atahan Çelebi, individual developer (decided 2026-12-11) | Privacy policy ("provided by"), support/privacy contact block, press facts, home page structured data |
| Contact email | config `contact.email` | the developer's public address (decided 2026-12-10) | Email link on privacy, support and press pages; Play listing contact |
| Publisher, release date, price | press page fact sheet | null | "Not announced yet" |
| Press image usage terms | config `pressImageTerms` | null | "Not published yet. Please do not use these images until terms are published here." |
| Social and community links | config `links` | empty | Nothing shown |
| Support form endpoint | env `SUPPORT_FORM_ENDPOINT` (repository variable in CI) | unset | No form; email contact or notice instead |
| Support form service | config `supportForm.processor` | Google (Apps Script and Gmail) | Named in the privacy policy and under the form |
| Support message retention | config `supportForm.retention` | "until your request is resolved, and no longer than 12 months after our last reply" (**proposed, confirm**) | Privacy policy, "Support requests" |
| Gameplay video | media page | none | "There is no gameplay video yet" |
| Logo and key art | press page | none | Typed wordmark; text says no logo exists yet |

`npm run check:store` fails while the developer name or contact email is missing.

## Pages

### Home `/`

| Section | Content | Source |
|---|---|---|
| Hero | Night street render, working-title wordmark, tagline, one-paragraph description, "Explore gameplay" and "View media" | Hero image: main menu backdrop (`scripts/menu/backdrop/menu_backdrop.gd`); description: `docs/TURN_SYSTEM.md` |
| Plan, Execute, Adapt | The three phases of a turn | `docs/TURN_SYSTEM.md`, D31 |
| One turn, ten points | Turn ledger: turn 1 of Safe House as the game's demo plans it, with a "Play turn" tick sweep | `scripts/tactics/demo_squad_plan.gd`, `resources/tactics/rules.tres` |
| What you control | 8 features, each with one line of real data | `src/data/features.ts`; costs and ranges from `rules.tres` |
| From the game | 5-image mosaic and link to media | `src/data/media.ts` |
| Campaign: Urban Crisis | Map screenshot, star table, list of six missions with status, optional branch | `resources/campaign/urban_crisis.tres`, `scripts/campaign/`, `docs/CAMPAIGN_ARCHITECTURE.md` |
| In development | Build 0.1.0, platform status, defense mode planned, link to log | `export_presets.cfg`, `docs/RELEASE_READINESS.md` |
| Closing | "Plan the entry. Control the squad. Bring everyone home." + two links | Five-star rule from `starTable` |

Structured data: `VideoGame` JSON-LD with name (and working-title note), description, genre, play mode, language, URL and image only. No author, platform,
date, rating or price, because none is confirmed.

### Gameplay `/gameplay/`

Point-cost table, then alternating text and screenshots: routes, doors and stacking, weapons and grenades, sight, turn
resolution, the turn ledger again, suspects, hostages, cinematic camera, stars and difficulty, the squad.

| Fact | Value on the site | Source |
|---|---|---|
| Points per turn, turn limit | 10, 20 | `rules.tres` |
| Step, open door, kick, facing | 1, 2, 1, 0 | `rules.tres` |
| Throws | Use every point left, always last order | `TurnPlanner`, D31 |
| Operator view, range | 120°, 14 m | `rules.tres` |
| Noise radii | Kick ~8 m, gunfire ~12 m | `scripts/tactics/tactical_rules.gd` defaults (8 and 12 cells; not overridden in `rules.tres`) |
| Hostage taker | Shoots 3 ticks after the alarm; a flashbang stops him | level JSON `house_01.json`, `HostilePlanner` |
| Surrender | Last suspect may give up | `rules.tres` (60%, not shown as a number) |
| Difficulty | Easy 65%, Medium 70% / 4 hits, Hard 80% / 5 hits | D55 |
| Weapon choice | Carbine or shotgun, locked after turn 1 | D59 |
| Squad | Hayes (leader), Cruz, Walker (assault), Brennan (support, shotgun) | `house_01.json`, operator cards |

### Media `/media/`

20 screenshots in six groups (planning, room clearing, hostage rescue, operators, cinematic camera, campaign and menus),
each with caption and capture source, all in one lightbox. A "Video" section says there is no video yet. Full list in
`ASSET_MANIFEST.md`.

### Development `/development/`

- Platform status: Android test builds only (emulator, no real phone), iOS planned (needs a Mac), Windows in development.
  Source: `docs/RELEASE_READINESS.md`, `docs/PLATFORM_COMPATIBILITY_MATRIX.md`.
- Development log from `src/content/updates/*.md`, newest first. Each entry lists its sources in front matter:

| Date | Entry | Sources |
|---|---|---|
| 2026-12-05 | From a 2D prototype to 3D, and from real time to turns | `docs/PROJECT_AUDIT.md`, D21–D31, `docs/TURN_SYSTEM.md` |
| 2026-12-06 | Main menu, campaign map and saved progress | D42, `docs/CAMPAIGN_ARCHITECTURE.md` |
| 2026-12-07 | Hostages, objectives and an armoured entry | D45–D50, `docs/PROJECT_STATUS.md` |
| 2026-12-08 | Difficulty levels, an in-mission guide and first platform checks | D55, D56, `docs/RELEASE_READINESS.md` |
| 2026-12-09 | Corners, weapon choice, voices and music | D57–D64, `docs/PROJECT_STATUS.md` |

- What comes next, in order, without dates: real-device testing, the other five missions, defense mode, polish before
  release. Source: `docs/ROADMAP.md`.

To add an entry: create `src/content/updates/YYYY-MM-DD-slug.md` with `title`, `date`, `summary`, optional `sources`, and
write only what the project's records show.

### Press kit `/press/`

Fact sheet (unknowns marked), short and long description, the 8 features, 6 screenshots linking to full-size WebP files,
usage terms (not published), logo status, contact (not published).

### Privacy policy `/privacy/` (store requirement)

Covers the game on all platforms and this website. Verified on 2026-12-10:

| Statement | How it was checked |
|---|---|
| No network code, works offline | No `HTTPRequest`, `HTTPClient`, `StreamPeerTCP/TLS`, `WebSocketPeer`, `ENetMultiplayerPeer`, `PacketPeerUDP`, `MultiplayerAPI` or `OS.shell_open` in `scripts/` or `scenes/` |
| No permissions | `export_presets.cfg`: no `permissions/*=true` entry for Android, no non-empty iOS privacy usage description |
| Only local data | `user://progress.json` (+ `.bak`, `.tmp`) from `scripts/campaign/save_store.gd`; `user://settings.cfg` from `scripts/menu/components/user_settings.gd` |
| Reset progress exists | `SET_RESET_PROGRESS` in `resources/i18n/strings.csv` |
| No ads, analytics, SDKs, purchases, accounts | No addons (CLAUDE.md), no such code in the project |
| Desktop log files | Godot's default file logging on desktop |
| Website: no cookies, analytics or third-party requests | Fonts self-hosted via Fontsource; the only scripts are the site's own (mobile menu, lightbox, turn ledger) plus JSON-LD data on the home page |

Also states: store data is handled by the stores, device backups, children, rights (GDPR), changes, contact.

### Support `/support/` (store requirement)

Seven questions: can I play, devices, release and price, internet and accounts, resetting progress, doors on routes, why an
operator did not fire. Contact block (notice while no address exists).

### Credits `/credits/`

Only what ships in the Android and iOS exports, from `docs/ASSET_LICENSES.md`: Godot Engine (MIT), Adobe Mixamo characters
and animations, Kenney Furniture Kit (CC0), The Free Firearm Sound Library (CC0), voices, music and sound effects made with
ElevenLabs. Kevin Iglesias and Quaternius packs are excluded from exports by `export_presets.cfg` and are not listed.
Website: Astro (MIT), Saira and IBM Plex Sans (SIL OFL 1.1). Notices: working title, fiction, no affiliation.

### 404 `/404.html`

"Room is empty", links home and to the screenshots. `noindex`, no canonical.

## Wording decisions

- The game is described as turn-based with simultaneous resolution ("both sides act at once, tick by tick"). Older project
  notes mention real time with pause; that model was replaced (D31) and is mentioned only as history.
- Missions other than Safe House are "in development", never "coming soon" with a date.
- Android is "test builds only" until a real-device test; iOS is "planned".
- Hostage-taker wording follows the level data: he shoots the hostage, so the copy says so plainly without detail.
