# Design system

The site borrows its look from the game's own interface (`scripts/menu/theme/ui_tokens.gd`): dark steel panels, one amber
action colour, the four operator colours and the 1 m planning grid. It should read as the game's briefing room, not as a
generic dark landing page. Tokens live in `src/styles/tokens.css`; base styles in `src/styles/global.css`.

## Principles

1. **The plan is the hero.** The signature element is the turn ledger: one real turn drawn as point budgets. Everything
   around it stays quiet.
2. **Data, not adjectives.** Each feature carries one line of real game data (costs, ranges, ticks). Claims that cannot be
   checked are not written.
3. **Status is honest and visible.** Anything not in the current build carries a status marker whose shape, not only its
   colour, says what it is.
4. **Captures, not art.** Images are in-engine frames with plain captions. No text over screenshots, no fake UI.
5. **One accent.** Amber means "act" (primary buttons, current page, data lines). Operator colours appear only where an
   operator is meant.

## Colour

| Token | Value | Use | Contrast on `--c-night` |
|---|---|---|---|
| `--c-night` | `#0b0e12` | Page background (game `BG_DEEP`) | |
| `--c-panel` | `#12171d` | Panels, contact block, ledger | |
| `--c-raised` | `#1a212a` | Raised surfaces | |
| `--c-line` / `--c-line-strong` | `#2a343f` / `#3b4652` | Hairlines, table rules | |
| `--c-grid` | steel at 9% | 1 m grid texture behind page headers and the ledger | |
| `--c-text` | `#e6e9ed` | Body and headings | 15.9:1 |
| `--c-text-dim` | `#a3aebb` | Secondary text | 8.6:1 |
| `--c-steel` | `#8593a3` | Labels, small meta text | 6.2:1 |
| `--c-amber` | `#e8a33a` | Primary action, current nav item, data lines | 9.0:1 |
| `--c-on-amber` | `#14110a` | Text on amber buttons | 8.7:1 on amber |
| `--c-olive` | `#a3ad72` | "In the current build" status | 8.1:1 |
| `--c-hostile` | `#ff5a4a` | Suspects (reserved) | 6.3:1 |
| `--c-op-blue/green/yellow/purple` | `#4aa3ff` `#5fd38a` `#f0c419` `#c77dff` | Hayes, Cruz, Walker, Brennan | |

Every text colour passes WCAG AA on all three surfaces (lowest: steel on raised, 5.2:1).

## Type

- **Saira** (variable, width axis): display and labels. Headings at `font-stretch: 68%`, uppercase only for the page title
  and hero; labels and meta at 88%. It echoes the condensed type of the game's HUD.
- **IBM Plex Sans** (variable): body text, 17 px base, line height 1.6, measure 64ch.
- Scale: `--fs-2xs` 12 px to `--fs-hero` (clamp to 152 px). Headings use `--lh-tight` 0.92 / `--lh-heading` 1.05.
- Numbers in data are tabular.

## Space and layout

- Spacing steps `--sp-1` (4 px) to `--sp-10` (128 px).
- `.container` for text and most sections; `.container--wide` only for full-bleed media (home gallery and campaign).
- Sections separate with a hairline (`--border`), not with cards or shadows. Lists are ruled rows.
- Breakpoints: 30 rem, 40 rem (phone), 48 rem (tablet), 64 rem (desktop two-column).

## Components (`src/components/`)

| Component | Role |
|---|---|
| `Header` | Sticky bar, wordmark + "Working title", five links with `aria-current`; on phones a Menu button (Escape and link click close it, focus returns) |
| `Footer` | Explore links, Legal and help (privacy, support, credits), build and fiction notice |
| `Wordmark` | Typed title as on the game's main menu: small amber "PROJECT" over large "TACTICS" |
| `Hero` | Full-bleed night street render, status line, wordmark, tagline, description, two buttons, capture credit |
| `PageHeader` | Inner-page title on the grid texture, optional note line and intro |
| `TurnLedger` | Signature: four lanes on a 10-point ruler, segments for move, door, throw and unused points, order list, legend, "Play turn" tick sweep |
| `FeatureList` | Ruled list of features with a data line and status |
| `StoryBlock` | Text beside a screenshot, alternating sides (gameplay page) |
| `Shot` | Figure with responsive AVIF/WebP picture, caption, optional source line, lightbox link |
| `Lightbox` | Native `<dialog>`: previous/next/close buttons, arrow keys, swipe, Escape, focus restored to the opener |
| `MissionList`, `PlatformList` | Ruled lists with status markers |
| `StatusBadge` | Filled square = in build, half square = in development / test builds, outline = planned or not announced |
| `ContactBlock` | Contact from config, a link to the support form, or a visible amber-edged notice while neither exists |
| `SupportForm` | Support request form (only when an endpoint is configured): two columns from 48 rem, one on phones; 3 rem controls on the night surface, amber focus ring, red border only after the person has typed an invalid value (`:user-invalid`); status line in a `role="status"` region (olive = sent, red = not sent); hidden honeypot field outside tab order and the accessibility tree |
| `Button` | Real links only. Primary = amber like the game's PLAY TURN, secondary = outline |
| `ClosingCta` | Last call to action over the second night street render |

## Motion

- One deliberate moment: the ledger's "Play turn" sweeps the ruler one tick every `--tick` (450 ms), like a turn resolving.
- Everything else is state change only (menu open, hover colour, focus ring). No scroll-triggered entrances.
- `prefers-reduced-motion: reduce` removes transitions and makes the sweep instant.

## Accessibility

- One `h1` per page, no skipped heading levels, landmarks (`header`, `nav`, `main`, `footer`), skip link to `#main`.
- Visible focus ring (2 px amber outline with offset) on every interactive element.
- Touch targets at least 44 px high for nav, buttons and lightbox controls.
- Images: descriptive alt text from `media.ts`; decorative backgrounds use empty alt. The ledger bar is `aria-hidden`
  because the order list under it says the same thing in text.
- Colour is never the only signal: status markers differ in shape; operator lanes carry names.
- Works without JavaScript: the nav links wrap under the wordmark, screenshot links open the image, the ledger shows the full plan.

## Don'ts

- No store badges, download buttons, countdowns, ratings or "coming soon" dates.
- No glows, gradients as decoration, glassmorphism, rounded cards or drop shadows on content.
- No monospace "terminal" styling and no fake military stencil fonts.
- No text or UI painted over screenshots.
