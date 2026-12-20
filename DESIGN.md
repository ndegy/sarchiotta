# Design

A warm, quiet look that lets the photographs of the house and of the coast do the talking:
paper-like cream backgrounds, deep pine-green bands, terracotta for actions and a touch of gold
on the dark sections. All values live as CSS custom properties at the top of `sito-v2/css/style.css`.

## Palette

| Token | Value | Use |
|-------|-------|-----|
| `--cream` | `#faf6ef` | Page background, text on dark bands |
| `--sand` | `#f1e9dc` | Soft surfaces, hover on light buttons |
| `--sand-deep` | `#e6dac6` | Image and map placeholders |
| `--pine` | `#1f3a30` | Feature bands, active gallery filter |
| `--pine-deep` | `#162b23` | History section |
| `--ink` | `#22261f` | Body text |
| `--muted` | `#5f645b` | Secondary text |
| `--line` | `rgba(34, 38, 31, .14)` | Hairlines and borders |
| `--terra` | `#a4502a` | Primary buttons, eyebrows, italic accents, focus ring |
| `--terra-dark` | `#8a4122` | Primary button hover |
| `--gold` | `#c9a46a` | Accents on dark sections: eyebrows, icons, timeline years, photo frames |

## Typography

Both families are self-hosted as WOFF2 (`sito-v2/fonts/`, latin and latin-ext subsets) and released under the SIL Open Font License.

- **Cormorant Garamond** 500, 500 italic, 600: headings. Italic words in a heading switch to terracotta (gold on dark bands).
  - Hero title: `clamp(54px, 8.4vw, 124px)`, line height .95
  - `h2`: `clamp(38px, 4.6vw, 62px)` · `h3`: `clamp(26px, 2.2vw, 32px)`, line height 1.08
- **Figtree** 400, 500, 600: body text and UI.
  - Body: 17px / 1.7 · lead: `clamp(18px, 1.5vw, 20px)`
  - Eyebrows: 600, 13px, uppercase, letter spacing .16em
  - Buttons: 600, 15px

Fallbacks: Georgia for the serif, the system UI font for the sans.

## Layout and components

- Content width 1200px, side gutter `clamp(20px, 5vw, 64px)`, section padding `clamp(80px, 10vw, 140px)`.
- Fixed header, 76px tall: transparent over the hero, solid cream once you scroll past it.
- Pill buttons (`border-radius: 999px`, min height 50px): terracotta, light and ghost variants.
- Photos sit on sand placeholders with explicit sizes, so nothing jumps while they load; key photos get an offset gold frame.
- On phones a sticky bar keeps the call and WhatsApp buttons in reach, and steps aside while the booking form is on screen.

## Motion

- One easing curve for everything: `cubic-bezier(.22, 1, .36, 1)`.
- Text fades up and photographs open like a curtain as they enter the viewport; the booking band photo has a gentle parallax.
- With `prefers-reduced-motion: reduce` all of this is switched off.
