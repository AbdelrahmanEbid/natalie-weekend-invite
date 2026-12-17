---
name: CITA-MATÓN · Midnight Date Dispenser
description: Nocturnal bilingual prize-dispenser console built on deep plum bays, hot magenta-pink capsules, electric cyan active strips, and warm cacao gold highlights.
colors:
  magenta-pink: "#ff3e9d"
  candy-pink-soft: "#ff8bc3"
  electric-cyan: "#36e2f5"
  cacao-gold: "#f4b942"
  cacao-gold-tint: "rgba(244, 185, 66, 0.14)"
  confetti-mint: "#4be39c"
  plum-ground: "#120b1b"
  console-bay: "#1b1129"
  recessed-slot: "#241736"
  slot-hover: "#2d1d43"
  media-well: "#0d0815"
  cream-ink: "#fff6e5"
  lavender-ink: "#d4c7e6"
  ink-on-accent: "#120b1b"
  border-subtle: "rgba(255, 246, 229, 0.16)"
  border-strong: "rgba(255, 246, 229, 0.34)"
typography:
  display:
    fontFamily: '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(2.35rem, 4.5vw, 4.15rem)"
    fontWeight: 800
    lineHeight: 0.98
    letterSpacing: "-0.03em"
  headline:
    fontFamily: '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(1.75rem, 2.8vw, 2.45rem)"
    fontWeight: 800
    letterSpacing: "-0.02em"
  title:
    fontFamily: '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
    fontSize: "1.65rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: '"Bricolage Grotesque", system-ui, -apple-system, sans-serif'
    fontSize: "1.3rem"
    fontWeight: 800
    lineHeight: 1.15
  lead:
    fontFamily: '"Onest", system-ui, -apple-system, sans-serif'
    fontSize: "clamp(1rem, 1.2vw, 1.125rem)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: '"Onest", system-ui, -apple-system, sans-serif'
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: '"Onest", system-ui, -apple-system, sans-serif'
    fontSize: "0.94rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: '"Onest", system-ui, -apple-system, sans-serif'
    fontSize: "0.95rem"
    fontWeight: 700
    lineHeight: 1.5
  mono-telemetry:
    fontFamily: '"JetBrains Mono", ui-monospace, monospace'
    fontSize: "0.78rem"
    fontWeight: 700
    letterSpacing: "0.06em"
    fontFeature: '"tnum"'
rounded:
  sm: "10px"
  md: "15px"
  lg: "22px"
  pill: "999px"
spacing:
  xs: "0.45rem"
  sm: "0.75rem"
  md: "1.25rem"
  lg: "1.6rem"
  xl: "3.25rem"
components:
  button-primary:
    backgroundColor: "{colors.magenta-pink}"
    textColor: "{colors.ink-on-accent}"
    rounded: "{rounded.md}"
    padding: "0.95rem 1.85rem"
  button-primary-hover:
    backgroundColor: "{colors.candy-pink-soft}"
    textColor: "{colors.ink-on-accent}"
  button-secondary:
    backgroundColor: "{colors.recessed-slot}"
    textColor: "{colors.cream-ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.68rem 1.2rem"
  button-secondary-hover:
    backgroundColor: "{colors.slot-hover}"
    textColor: "{colors.cream-ink}"
  button-pick-movie:
    backgroundColor: "{colors.recessed-slot}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 0.9rem"
  button-pick-movie-active:
    backgroundColor: "{colors.cacao-gold}"
    textColor: "{colors.ink-on-accent}"
  button-dodge:
    backgroundColor: "rgba(36, 23, 54, 0.88)"
    textColor: "{colors.lavender-ink}"
    rounded: "{rounded.sm}"
    padding: "0.6rem 1.1rem"
  button-dodge-hover:
    textColor: "{colors.cream-ink}"
  marquee-bar:
    backgroundColor: "{colors.console-bay}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1.25rem"
  deadline-pill:
    backgroundColor: "{colors.magenta-pink}"
    textColor: "{colors.ink-on-accent}"
    rounded: "{rounded.pill}"
    padding: "0.42rem 0.85rem"
  sound-pill:
    backgroundColor: "{colors.recessed-slot}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.pill}"
    padding: "0.38rem 0.8rem"
  sound-pill-active:
    backgroundColor: "{colors.electric-cyan}"
    textColor: "{colors.ink-on-accent}"
  console-bay:
    backgroundColor: "{colors.console-bay}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.md}"
  day-slot:
    backgroundColor: "{colors.recessed-slot}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.md}"
    padding: "0.85rem 1.05rem"
  day-slot-hover:
    backgroundColor: "{colors.slot-hover}"
  capsule:
    backgroundColor: "{colors.recessed-slot}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.md}"
    padding: "0.95rem"
  capsule-hover:
    backgroundColor: "{colors.slot-hover}"
  dispatch-bar:
    backgroundColor: "rgba(54, 226, 245, 0.08)"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.md}"
    padding: "0.8rem 1.15rem"
  movie-card:
    backgroundColor: "{colors.console-bay}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.lg}"
  input-field:
    backgroundColor: "{colors.plum-ground}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.sm}"
    padding: "0.72rem 0.95rem"
  combo-toggle:
    backgroundColor: "{colors.recessed-slot}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.sm}"
    padding: "0.7rem 0.95rem"
  rsvp-box:
    backgroundColor: "{colors.console-bay}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.lg}"
    padding: "{spacing.lg}"
  submit-status:
    backgroundColor: "rgba(75, 227, 156, 0.12)"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.md}"
    padding: "1rem 1.15rem"
  submit-status-warning:
    backgroundColor: "{colors.cacao-gold-tint}"
    textColor: "{colors.cream-ink}"
  trailer-dialog:
    backgroundColor: "{colors.console-bay}"
    textColor: "{colors.cream-ink}"
    rounded: "{rounded.lg}"
    width: "min(920px, calc(100dvw - 2rem))"
---

# Design System: CITA-MATÓN · Midnight Date Dispenser

## Overview

**Creative North Star: "The Nocturnal Prize Console"**

CITA-MATÓN treats a personal weekend invitation as a tactile, illuminated nocturnal prize machine rather than a generic centered greeting card or sterile calendar poll. Deep plum chassis layers establish nocturnal atmosphere while recessed console bays and stepped violet slots organize every interaction into crisp, touch-ready targets. Warm cream typography and lavender-tinted secondary copy preserve high legibility across dark surfaces without resorting to flat neutral grays.

The interface rejects clichéd pastel Valentine templates, decorative zero-offset neon glows, and scroll-gated reveal animations in favor of immediate clarity and responsive warmth. Electric cyan marks navigation, selection strips, and pass telemetry; hot magenta-pink drives primary commitment and Pink Christmas market energy; and warm cacao gold highlights cozy movie-night choices and alert fallbacks. Exponential spring transitions and a bounded dodging interaction provide playful personality while keeping all resting elements visible and keyboard-accessible.

**Key Characteristics:**
- Deep four-step plum surface ladder (`#120b1b` ground to `#2d1d43` hovered slots) with ambient corner-lit radial atmosphere.
- Role-separated high-luminance accents (`#ff3e9d` pink, `#36e2f5` cyan, `#f4b942` gold) paired exclusively with `#120b1b` dark ink on filled controls.
- Self-hosted tri-font pairing: expressive heavy `Bricolage Grotesque` headlines, readable `Onest` bilingual copy, and tabular `JetBrains Mono` console telemetry.
- Concentric nested geometry stepping down from `22px` outer bays through `15px` interactive slots to `10px` inner thumbnails and inputs.
- Built-surface parity across scrollbars, text selection, input carets, link underlines, and `3px` cyan keyboard focus rings.

## Colors

The nocturnal palette pairs a stepped deep-plum surface architecture with three luminous neon-and-cacao accents and warm cream-to-lavender inks.

### Primary
- **Magenta Pink** (`#ff3e9d`): Primary brand and commitment accent used on the top marquee border, countdown pill, primary CTA buttons, Pink Christmas active capsule outline, sad-sticker alert border, trailer dialog frame, checkbox accent, text selection fill, and scrollbar thumb.
- **Candy Pink Soft** (`#ff8bc3`): Soft highlight pink used for the recipient name accent in the hero headline, primary button hover fill, default capsule status text, movie card vibe line, dodge button hover border, and sticker frame border.

### Secondary
- **Electric Cyan** (`#36e2f5`): Console telemetry and active-selection accent used on the brand wordmark, bay heading icons, active day-slot border and pill badge, active soundtrack toggle fill, live dispatch icon, Weekend Pass ticket border and heading, text link underlines, skip link fill, input caret, and `:focus-visible` outline ring.

### Tertiary
- **Cacao Gold** (`#f4b942`): Movie-night and caution accent used on the active Horror + Chocolate capsule border and status, selected movie card border, active `"Picked"` movie toggle button, movie runtime metadata, and warning banner borders.
- **Cacao Gold Tint** (`rgba(244, 185, 66, 0.14)`): Translucent amber wash backing fallback warning status banners when email delivery fails or needs manual backup.
- **Confetti Mint** (`#4be39c`): Semantic confirmation accent used on the submitted RSVP success border and celebration confetti particles.

### Neutral
- **Plum Ground** (`#120b1b`): Deepest viewport canvas background, scrollbar track, and recessed text input well; paired with subtle ambient top-right pink (`rgba(255, 62, 157, 0.18)`) and top-left cyan (`rgba(54, 226, 245, 0.1)`) radial glows on `body`.
- **Console Bay** (`#1b1129`): Primary structural container surface used on the marquee bar, dual console bays, movie lineup cards, market spotlight band, sad-sticker drawer, RSVP ticket shell, and modal trailer dialog.
- **Recessed Slot** (`#241736`): Interactive inner surface for day slots, plan capsules, sound toggle, secondary buttons, movie pick buttons, and the combo checkbox toggle.
- **Slot Hover** (`#2d1d43`): Elevated plum tint applied when hovering resting day slots, plan capsules, and secondary action buttons.
- **Media Well** (`#0d0815`): Deep shadow backdrop behind rounded `16 / 10`, `16 / 9`, and `4 / 3` photographic thumbnails so media crops sit recessed inside cards.
- **Cream Ink** (`#fff6e5`): Primary high-contrast foreground text (`17.96:1` on Plum Ground) used for headings, active button labels, and primary list items.
- **Lavender Ink** (`#d4c7e6`): Hue-matched secondary text color (`10.48:1–12.04:1` across dark surfaces) used for hero leads, Spanish subtitles, card descriptions, dodge hints, form labels, and footer captions.
- **Ink on Accent** (`#120b1b`): Dark plum ink placed exclusively over high-luminance filled accents (`#ff3e9d`, `#ff8bc3`, `#36e2f5`, `#f4b942`, and `::selection`), maintaining at least `5.90:1` WCAG AA/AAA contrast.
- **Subtle Cream Hairline** (`rgba(255, 246, 229, 0.16)`): Resting container and divider hairline across bays, inactive slots, movie cards, pass rows, dialog headers, and the footer rule.
- **Strong Cream Border** (`rgba(255, 246, 229, 0.34)`): Tactile interactive stroke on resting controls (`sound-pill`, secondary buttons, inputs, dodge button, combo toggle) and hovered slots.

Note: Two single-use translucent status fills (`rgba(54, 226, 245, 0.08)` on the dispatch bar and `rgba(75, 227, 156, 0.12)` on the confirmation banner) plus one-off dark/cream media values (`#07040c` trailer iframe well and `#f4e6d2` rotated die-cut sticker paper border) stay local to those rules rather than expanding the `:root` palette.

### Named Rules
**The Plum-to-Slot Step Rule.** Surface hierarchy progresses strictly by tonal stepping from Plum Ground (`#120b1b`) to Console Bay (`#1b1129`) to Recessed Slot (`#241736`) to Slot Hover (`#2d1d43`); never place a darker background inside a lighter slot except for recessed `#0d0815` media wells and `#120b1b` input fields.
**The Role-Lit Accent Rule.** Reserve Magenta Pink (`#ff3e9d`) for primary actions and market urgency, Electric Cyan (`#36e2f5`) for navigation, focus, and date telemetry, and Cacao Gold (`#f4b942`) for movie picks and warning recovery; never apply dark ink except `#120b1b` on top of filled accent pills or buttons.
**The No-Gray-On-Plum Rule.** Derive all muted ink and hairlines from warm cream (`#fff6e5` at `16%`/`34%` alpha) or plum-tinted lavender (`#d4c7e6`); never introduce neutral `#888` or pure black/gray text on plum surfaces.

## Typography

**Display Font:** Bricolage Grotesque (with `system-ui, -apple-system, sans-serif` fallback)
**Body Font:** Onest (with `system-ui, -apple-system, sans-serif` fallback)
**Label/Mono Font:** JetBrains Mono (with `ui-monospace, monospace` fallback)

**Character:** Heavy `800`-weight `Bricolage Grotesque` gives the Spanish/English headlines punchy poster warmth with tight negative tracking, while `Onest` keeps conversational copy and bilingual tags crisp across screens. `JetBrains Mono` provides tabular mechanical telemetry for countdown clocks, step badges, movie runtimes, and ticket pass keys.

### Hierarchy
- **Display** (`800`, `clamp(2.35rem, 4.5vw, 4.15rem)`, `0.98` line-height, `-0.03em` tracking; `1.85rem` under `560px`): Hero invite headline (`"¿Qué sale este finde, Natalie?"`) with balanced wrapping (`text-wrap: balance`).
- **Headline** (`800`, `clamp(1.75rem, 2.8vw, 2.45rem)`, `-0.02em` tracking): Below-the-fold section headers (`Movie night lineup`, `Pink Christmas at Stephansplatz`, `Lock in our weekend pass`) with balanced wrapping.
- **Title** (`800`, `1.65rem`, `1.15` line-height, `-0.02em` tracking; `1.18rem` for bay headings under `560px`): Console bay headings, Pink Christmas spotlight heading, and sad-sticker reaction heading.
- **Card & Slot Titles** (`800`, `1.25rem–1.4rem`, `1.15` line-height): Interactive day dates (`1.25rem`; `1rem` mobile), plan capsule titles (`1.3rem`; `0.96rem` mobile), trailer dialog title (`1.3rem`), movie card titles (`1.35rem`), and Weekend Pass title (`1.4rem`).
- **Lead & Body** (`400`, `clamp(1rem, 1.2vw, 1.125rem)` lead / `1rem` base / `0.9rem–0.98rem` supporting, `1.5` line-height; `0.85rem` lead at `1.32` line-height under `560px`): Hero description (`46ch` max measure), section notes (`46ch`), body paragraphs (`56ch`), Spanish subtitles, movie notes, and footer text.
- **Label & Action** (`700` / `600`, `0.84rem–0.95rem` buttons & form labels; `1.18rem` `800` `Bricolage Grotesque` on primary CTA): Secondary buttons, sound toggle (`0.84rem`; `0.7rem` mobile), dodge hint (`0.86rem`), pick buttons (`0.92rem`), and combo toggle (`600`).
- **Mono Telemetry** (`700`, `0.75rem–0.82rem`, `0.06em` tracking on marquee steps, `tabular-nums`): Countdown pill (`0.82rem`; `0.62rem` mobile), marquee steps (`0.78rem`), movie runtime (`0.78rem`), pass keys (`0.8rem`), capsule status (`0.76rem`; `0.64rem` mobile), and day tags (`0.75rem`; `0.64rem` mobile).

### Named Rules
**The Tabular Telemetry Rule.** Apply `JetBrains Mono` with `font-variant-numeric: tabular-nums` exclusively to time, date, countdown, runtime, step-index, and key-label telemetry; never set conversational prose in monospace.
**The Tight-Display Balance Rule.** Keep display weights at `800` with `-0.02em` to `-0.03em` letter-spacing (never tighter than `-0.04em`) and pair `text-wrap: balance` with `46ch–56ch` prose measures so bilingual titles break cleanly across viewports.

## Layout

The page lives inside a centered fluid `.shell` container (`min(1240px, 100% - 2.5rem)`, `padding-block: 1.25rem 4.5rem`) designed so the entire decision loop fits cleanly into the opening desktop and mobile viewport. At the top, the `.marquee` console bar aligns brand wordmark, sequential step index (`01 DÍA · 02 PLAN · 03 ENVIAR`), soundtrack toggle pill, and live countdown badge in a wrapping flex row.

Below the marquee, `.hero` pairs the display headline (`1.25fr`) beside a bottom-aligned lead paragraph (`0.85fr`, `gap: 0.9rem 2rem`). Immediately underneath sits `.console-grid` (`1fr` Left Bay / `1.05fr` Right Bay, `gap: 1.25rem`): three stacked `.day-slot` rows on the left and a 2-column `.capsule-pair` grid (`gap: 0.85rem`) on the right. A full-width `.dispatch-bar` and flex `.action-deck` (`justify-content: space-between`) complete the first viewport with the primary CTA and a bounded `480px`-max `.dodge-arena`.

Below-the-fold sections advance by `3.25rem` (`--xl` vertical rhythm), opening with asymmetric `.section-header` grids (`1.15fr / 0.85fr`, `1.25rem` bottom gap). Movie picks use a 3-column `.movies-grid` (`gap: 1.15rem`) above a full-width custom movie bar; the market spotlight splits `1fr / 1.1fr`; and the Weekend Pass RSVP ticket splits `0.95fr / 1.05fr` (`gap: 1.75rem`) across a vertical dashed tear perforation.

At `max-width: 960px`, multi-column grids collapse to `1fr`, `.marquee-steps` hides, `.pass-preview` switches from an inline-end dashed border to a block-end dashed border (`1.35rem` padding), and `.action-deck` and `.sad-card` stack vertically. At `max-width: 560px`, `.shell` gutters narrow to `1.15rem` total (`100% - 1.15rem`), padding and font sizes compress across the console, `.day-main` turns horizontal (`flex-direction: row`), `.capsule-pair` preserves its 2-column side-by-side grid with a `2 / 1` thumbnail aspect ratio while hiding `.capsule-sub` for above-the-fold fit, and `.movie-actions` stacks vertically (`1fr`).

### Named Rules
**The First-Viewport Console Rule.** Keep the marquee, hero headline, dual decision bays, live status dispatch, and action deck tightly composed above the fold (`1.25rem` grid gaps on desktop; `0.55rem–0.6rem` on `<= 560px` mobile with side-by-side `2`-column capsules) so the primary decision requires zero scrolling before interaction.

## Elevation & Depth

Depth relies on a hybrid tonal-and-shadow model: structural surfaces step lighter from `#120b1b` ground to `#1b1129` bays to `#241736` slots while casting deep, downward-offset plum-black shadows with negative horizontal spread (`-8px` to `-12px`) to anchor hardware bays cleanly without fuzzy neon fog. Surfaces remain calm at rest and illuminate with `2px` colored borders, dual-tint gradients, and subtle `-1px` to `-2px` upward lifts on hover or selection.

Motion follows a single snappy exponential ease-out (`cubic-bezier(0.16, 1, 0.3, 1)`, `--ease-spring`) across state shifts (`0.25s–0.28s`), the bounded dodge transform (`0.34s` via `--dodge-x`, `--dodge-y`, `--dodge-rot`), and native top-layer `<dialog>` opening/closing (`0.28s` with `transition-behavior: allow-discrete` and `@starting-style` scaling from `0.95` to `1`). Every resting section stays visible by default and all scroll, dodge, confetti (`1.7s`), and dialog scaling animations simplify or disable under `prefers-reduced-motion: reduce`.

### Shadow Vocabulary
- **Bay Elevation** (`box-shadow: 0 20px 42px -12px rgba(5, 2, 12, 0.72)`): Applied to primary chassis blocks (`.bay`, `.sad-card`, `.market-band`, `.rsvp-box`).
- **Card & Marquee Elevation** (`box-shadow: 0 12px 28px -8px rgba(5, 2, 12, 0.65)`): Applied to the top `.marquee` bar and resting `.movie-card` containers.
- **Active Day Slot** (`box-shadow: 0 12px 24px -10px rgba(5, 2, 12, 0.78)`): Lifts the pressed `.day-slot[aria-pressed="true"]` alongside its `2px` cyan border and pink-to-cyan gradient sweep.
- **Active Plan Capsule** (`box-shadow: 0 12px 26px -10px rgba(5, 2, 12, 0.78)`): Lifts the pressed `.capsule[aria-pressed="true"]` under its `2px` gold or pink frame.
- **Primary CTA** (`box-shadow: 0 14px 28px -10px rgba(5, 2, 12, 0.8)`): Grounds `.btn-primary` action triggers.
- **Selected Movie Card** (`box-shadow: 0 16px 34px -10px rgba(5, 2, 12, 0.85)`): Emphasizes `.movie-card.is-selected` beneath its `2px` cacao-gold border.
- **Die-Cut Sticker Frame** (`box-shadow: 0 12px 24px -8px rgba(0, 0, 0, 0.65)`): Separates the rotated (`-3deg`) cream sticker polaroid from the sad-drawer bay.
- **Modal Dialog** (`box-shadow: 0 28px 60px -12px rgba(0, 0, 0, 0.85)`): Elevates the top-layer trailer dialog over a `rgba(8, 4, 14, 0.78)` backdrop.

### Named Rules
**The Tonal Chassis + Directional Shadow Rule.** Always pair elevated cards and bays with downward vertical offset and negative spread in dark plum shadow (`rgba(5, 2, 12, 0.65–0.85)`); never use zero-offset colored neon glow halos or flat hard-offset neobrutalist shadows.
**The Visible-At-Rest Motion Rule.** Keep every primary section opaque and stationary on initial load, reserve spring motion (`cubic-bezier(0.16, 1, 0.3, 1)`) for direct user feedback (slot activation, button lift, bounded dodge, dialog reveal), and guard every transform or keyframe animation with `prefers-reduced-motion: reduce`.

## Shapes

Corner geometry follows a crisp four-tier concentric system paired with mechanical border weights (`1.5px` resting, `2px` active/hero chassis) and dashed boundary cues for playful or perforated surfaces. Outer console bays, movie cards, market spotlight, sad drawer, RSVP ticket, and modal dialog take `--radius-lg` (`22px`); inner marquee bar, day slots, plan capsules, dispatch bar, primary CTA, dodge arena, market photo, custom movie bar, and status alerts step down to `--radius-md` (`15px`); compact buttons, inputs, checkboxes, capsule thumbnails, and dodge thumbnails take `--radius-sm` (`10px`); and telemetry/audio badges lock to full capsule pills (`999px`).

Special mechanical silhouettes punctuate the system: the `.dodge-arena` and `.btn-dodge` use `1.5px dashed` borders to signal a playful trap zone; the `.rsvp-box` splits preview stub from form across a `2px dashed` cyan perforation; the `.sticker-frame` tilts `-3deg` with `18px` outer and `12px` inner corners; and confetti pieces clip to `10px x 16px` (`3px` radius). Native browser surfaces share the exact same geometry and palette: dark `color-scheme`, pink scrollbar thumb on plum track, `3px` solid cyan `:focus-visible` outlines with `3px` offset, cyan input carets, and `4px` cyan link underlines.

### Named Rules
**The Concentric Container Step Rule.** Nested controls step down one radius tier (`22px` bay -> `15px` slot/capsule -> `10px` inner thumbnail/button); never place a sharper-cornered `22px` box inside a `15px` parent or match identical outer and inner radii across padded frames.
**The Built-Surface Parity Rule.** Theme every native browser affordance (`::selection`, `scrollbar-color`, `caret-color`, `:focus-visible`, `text-underline-offset`) directly from the palette so focus rings (`3px solid #36e2f5`, `3px` offset) and text selection (`#ff3e9d`) feel engineered into the console.

## Components

### Buttons
Tactile, pill-free rectangular controls with crisp `10px` or `15px` radii, generous `>= 2.75rem` tap heights, and authored inline SVGs (`stroke-width: 2–2.4`, round caps and joins).
- **Shape:** `15px` radius (`--radius-md`) on primary CTAs; `10px` radius (`--radius-sm`) on secondary, movie-pick, and dodge controls.
- **Primary:** Magenta Pink (`#ff3e9d`) fill with `#120b1b` ink (`--ink-on-accent`), `Bricolage Grotesque` `1.18rem` (`800`), `min-block-size: 3.5rem`, `padding: 0.95rem 1.85rem` (`2.85rem` / `0.65rem 1.15rem` mobile).
- **Hover / Focus:** Transitions to Candy Pink Soft (`#ff8bc3`) with `translateY(-2px)` spring lift on primary hover; `3px solid #36e2f5` outline (`3px` offset) on `:focus-visible` across all interactive elements.
- **Secondary / Pick / Dodge:** Secondary buttons (`.btn-secondary`) use Recessed Slot (`#241736`), `1.5px solid` Strong Cream Border, `padding: 0.68rem 1.2rem`, shifting to Slot Hover (`#2d1d43`) and cyan border on hover. Movie pick buttons (`.btn-pick-movie`) toggle from Recessed Slot to Cacao Gold (`#f4b942`) with `#120b1b` ink and inline SVG check when `[aria-pressed="true"]`. The dodge button (`.btn-dodge`) wears `rgba(36, 23, 54, 0.88)` with a `1.5px dashed` border and Lavender Ink, shifting to Cream Ink and soft pink dashed stroke on hover.

### Chips
Compact pill telemetry and explicit toggle badges (`999px` radius) carrying `JetBrains Mono` data or music state.
- **Style:** `.deadline-pill` renders solid Magenta Pink (`#ff3e9d`) with `#120b1b` ink, `0.82rem` tabular mono (`padding: 0.42rem 0.85rem`). `.day-tag` renders `0.75rem` tabular mono with `1px solid rgba(255, 246, 229, 0.22)` and `padding: 0.32rem 0.68rem`. `.sound-pill` renders `#241736` with `1.5px solid` Strong Cream Border (`padding: 0.38rem 0.8rem`) and `16px` music SVG.
- **State:** When its parent `.day-slot` has `aria-pressed="true"`, `.day-tag` fills with Electric Cyan (`#36e2f5`) and `#120b1b` ink; `.sound-pill` shifts border to cyan on hover and fills solid Electric Cyan with `#120b1b` ink when `aria-pressed="true"`.

### Cards / Containers
Stepped Console Bay (`#1b1129`) and Recessed Slot (`#241736`) modules anchored by subtle hairlines and directional plum shadows.
- **Corner Style:** `22px` (`--radius-lg`) on `.bay`, `.movie-card`, `.market-band`, `.sad-card`, `.rsvp-box`, and `dialog:modal`; `15px` (`--radius-md`) on `.day-slot` and `.capsule`.
- **Background:** Console Bay (`#1b1129`) for outer frames; Recessed Slot (`#241736`) shifting to Slot Hover (`#2d1d43`) on day slots and capsules. Active day slots illuminate with `linear-gradient(90deg, rgba(255, 62, 157, 0.3), rgba(54, 226, 245, 0.18))`; active capsules illuminate with `170deg` gold-or-pink-tinted dark gradients.
- **Shadow Strategy:** Resting bays use `--shadow-bay`; movie cards use `--shadow-card`; active day slots, active capsules, selected movie cards, and open dialogs intensify downward shadow depth (`0.78–0.85` opacity).
- **Border:** `1.5px solid` Subtle Cream Hairline at rest (`rgba(255, 62, 157, 0.35)` on `.market-band`), stepping to `2px solid` Electric Cyan (active day slot, `.rsvp-box`), Cacao Gold (active horror capsule, `.movie-card.is-selected`), or Magenta Pink (active market capsule, `.sad-card`, `dialog:modal`).
- **Internal Padding:** `1.25rem` on bays, `0.85rem 1.05rem` on day slots (`min-block-size: 4.35rem`), `0.95rem` on capsules, `1.1rem 1.15rem 1.2rem` on movie card bodies, `1.4rem` on market band, `1.6rem` on `.rsvp-box`.

### Inputs / Fields
High-contrast dark-well inputs and accessible toggles embedded into `#1b1129` surfaces.
- **Style:** `.text-input` and `.textarea-input` drop below the bay onto Plum Ground (`#120b1b`) with `1.5px solid` Strong Cream Border, `10px` radius, `0.72rem 0.95rem` padding, Cream Ink text, and cyan `caret-color`. `.combo-toggle` wraps a native `1.15rem` square checkbox (`accent-color: #ff3e9d`) in a `#241736` pill-free row (`10px` radius, `padding: 0.7rem 0.95rem`).
- **Focus:** Inherits the global `3px solid #36e2f5` outline with `3px` offset (`:focus-visible`).

### Navigation
Single-row top `.marquee` console bar plus keyboard skip-to-content and trailer popout links.
- **Style, typography, default/hover/active states, mobile treatment:** `.marquee` sits in `#1b1129` with a `2px solid #ff3e9d` border, `15px` radius, and `0.85rem 1.25rem` padding (`0.48rem 0.72rem` under `560px`). Left side anchors the `24px` SVG console mark and `Bricolage Grotesque` `800` wordmark in Electric Cyan; center displays `JetBrains Mono` step telemetry (`hidden` below `960px`); right groups the soundtrack pill and countdown pill. Text links (`.jump-link`) underline in cyan (`text-underline-offset: 4px`) and turn cyan on hover, remaining visible at all viewports inside the trailer dialog footer. `.skip-link` slides in at `16px` offset on focus with cyan fill and `#120b1b` ink.

### Signature Components: The Dodging Trap Arena, Dispatch Bar & Weekend Pass Ticket
- **Bounded Dodge Arena & Sad Sticker Drawer:** `.dodge-arena` (`min-block-size: 4.9rem`, max `480px` width, `1.5px dashed` `20%` cream border, `rgba(27, 17, 41, 0.55)` fill) houses a `40px` square thumbnail peek, hint text, and `.btn-dodge`. Pointer hover (mouse) or tap updates CSS custom properties `--dodge-x`, `--dodge-y`, and `--dodge-rot` inside container bounds with a `0.34s` spring transform; after 3 dodges or keyboard activation (`Enter` / `Space`), `.sad-card` (`#1b1129`, `2px solid #ff3e9d`) opens inline below without trapping focus, displaying the `-3deg` rotated `#f4e6d2` sticker frame (`150px` square) and recovery CTA.
- **Live Status Dispatch & Weekend Pass Ticket:** `.dispatch-bar` echoes live Spanglish state in `rgba(54, 226, 245, 0.08)` with a `1px` cyan border. `.rsvp-box` (`2px solid #36e2f5`, `22px` radius) pairs a live `<dl>` ticket stub (`.pass-preview`) separated by a `2px dashed` cyan perforation with the RSVP note form, primary submit CTA, WhatsApp link, clipboard copy button, and Mint/Gold `.submit-status` feedback banner.

## Do's and Don'ts

### Do:
- **Do** step surfaces cleanly along `#120b1b` -> `#1b1129` -> `#241736` -> `#2d1d43` and reserve `#0d0815` for recessed photographic media wells.
- **Do** pair filled `#ff3e9d`, `#ff8bc3`, `#36e2f5`, and `#f4b942` accents exclusively with `#120b1b` (`--ink-on-accent`) text so every button and badge clears WCAG AA/AAA (`>= 5.90:1`).
- **Do** use authored inline SVGs (`2px–2.4px` stroke, `round` linecap and linejoin) for all UI control and navigation icons, keeping emojis strictly inside conversational Spanglish copy.
- **Do** honor `prefers-reduced-motion: reduce` on smooth scrolling, spring dodge offsets, top-layer `<dialog>` scale transitions, and celebratory confetti bursts.
- **Do** preserve concentric corner radii (`22px` outer chassis -> `15px` interactive slots/buttons -> `10px` inner media/inputs -> `999px` pills) and `3px solid #36e2f5` (`3px` offset) `:focus-visible` rings.
- **Do** keep mobile capsules side-by-side (`2` columns) and all resting content visible on load so the entire choice console reads within the first viewport.

### Don't:
- **Don't** place un-tinted neutral gray text or borders over plum surfaces; always use Cream Ink (`#fff6e5`), Lavender Ink (`#d4c7e6`), or cream alpha hairlines.
- **Don't** apply zero-offset colored neon glow halos or hard `4px 4px 0` neobrutalist offset shadows; shadows must carry vertical offset, negative spread, and soft plum-black blur.
- **Don't** hide resting sections at `opacity: 0` behind scroll triggers or trap keyboard/touch users inside the dodging `"No puedo"` interaction.
- **Don't** set conversational headlines or body copy in `JetBrains Mono` (`--font-mono` belongs strictly to dates, runtimes, step telemetry, and pass keys).
- **Don't** swap self-hosted `Bricolage Grotesque` or `Onest` for generic platform system sans fallbacks as the primary display/body voice, or invent eyebrow kickers above section headings.
- **Don't** duplicate or override `:root` color tokens with un-tokenized gray or arbitrary hex values on new components or screens.
