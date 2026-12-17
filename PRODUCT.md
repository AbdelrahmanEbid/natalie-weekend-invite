# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Plain static HTML, CSS, and vanilla JavaScript deployed to a public GitHub Pages repository under GitHub user `AbdelrahmanEbid` (`Abdelrahman Ebid`). Zero build pipeline so Abdel can easily swap movie picks, trailer URLs, or personal photos directly in repo files.

## Users

- **Primary visitor:** Natalie, Abdel's Spanish/Latina girlfriend, opening the link on her phone or laptop (youthful, playful, bilingual English + casual Spanish/Spanglish tone with expressive chat emojis).
- **Author & recipient:** Abdel (`abdalrhman7mida@gmail.com`), who sends the invite link and receives Natalie's chosen date, outing/movie plan, and optional note.

## Product Purpose

Turn a weekend hangout invitation into a memorable, funny, charming interactive experience where Natalie picks a day (**Friday Dec 18**, **Saturday Dec 19**, or **Sunday Dec 20, 2026**), chooses between **Cozy Horror Movie Night + Chocolate** or **Pink Christmas Market / Outdoor Night**, previews 3 starter horror movie picks with trailers, interacts with a playful dodging/reluctant "Not free" option (featuring a sad Abdel sticker fallback and easy photo slot), and locks in her answer so Abdel receives it automatically.

## Positioning

A personal, two-person interactive date invitation rather than a generic calendar poll or greeting card template: every micro-copy beat, inside-joke interaction, trailer preview, and date constraint (catching Munich's Pink Christmas market before its Dec 20 close) is built specifically for Abdel and Natalie.

## Operating Context

- Current calendar context: **Friday Dec 18**, **Saturday Dec 19**, **Sunday Dec 20, 2026**.
- Inferred assumption (to stay editable): "Pink Christmas market" ending Dec 20 matches Munich's *Pink Christmas* at Stephansplatz (Glockenbachviertel), open until 10 PM on Dec 20; copy keeps it natural and easy to adjust if another location is meant.
- Hosted statically on GitHub Pages with no backend server.

## Capabilities and Constraints

- **Date choices:** Friday Dec 18, Saturday Dec 19, Sunday Dec 20 (highlighting Saturday Dec 19 / Sunday Dec 20 as the final Pink Christmas window).
- **Activity paths:**
  1. Cozy Horror Movie Night with chocolate at home (includes 3 temporary starter horror/thriller movie picks with embedded/linked YouTube trailers, clearly labeled easy-to-swap in one clean config/data block for Abdel).
  2. Pink Christmas Market (outdoor evening stroll + warm drinks, catching it before the Dec 20 closing deadline) / outdoor combo.
- **Playful rejection mechanic:** A "Not free / No puedo" button that either playfully dodges/runs away or triggers a dramatic sad Abdel sticker/reaction image (custom illustrated fallback shipped now, plus an `assets/abdel-sad.jpg` drop-in override) and nudges her back to picking a day.
- **Result delivery (confirmed):** Silent AJAX submission via **FormSubmit.co** to `abdalrhman7mida@gmail.com` (requires one-time activation click by Abdel on first test email) plus instant **WhatsApp message / Copy plan summary** backup so Natalie's choice always reaches Abdel even before email activation or offline.
- **Accessibility & responsiveness:** Must work smoothly on mobile touchscreens (especially the dodging "Not free" button — works on tap/click too, never traps keyboard focus or blocks access) and desktop browsers.

## Brand Commitments

- Names: **Natalie** and **Abdel**.
- Tone: Funny, warm, youthful, subtly romantic without cheesy corporate clichés, embracing natural English + casual Spanish/Spanglish touches and expressive emojis.
- Canva / Figma MCP note: Confirmed connected; any custom graphic/asset or comp can leverage available creative tools while keeping the shipped static site self-contained.

## Evidence on Hand

- Confirmed names: Natalie & Abdel.
- Confirmed dates: Fri Dec 18, Sat Dec 19, Sun Dec 20, 2026; Pink Christmas deadline Dec 20.
- Confirmed email endpoint: `abdalrhman7mida@gmail.com`.
- User-provided personal photo: `assets/movie-night-deserts.png` (optimized copy `assets/movie-night-deserts.webp`) showing chocolate fondue with marshmallows, berries, and wafers for the Horror + Chocolate capsule.
- User-provided audio meme track: `assets/mi-pan-su-su-sum.mp3` (copied from `assets/Mi Pan Su Su Sum Original (Letra ⧸ Lyrics).mp3`) wired to an explicit user-triggered soundtrack toggle.
- Absences / starter placeholders (must be clearly structured for easy editing, never claimed as final real user photos):
  - Abdel's real sad selfie (`assets/abdel-sad.jpg` slot; custom sticker illustration shipped as default fallback).
  - Final 3 movies (3 curated starter horror movies with verified real YouTube trailers included as temporary picks for Abdel to keep or swap).

## Product Principles

1. **Instant delight in the first screen:** Natalie immediately understands who it's from, what's being asked, and wants to tap/play within two seconds.
2. **Playful teasing without friction:** The dodging "No" button and sad-Abdel sticker entertain without locking out mobile tap users or breaking accessibility.
3. **Zero-fail RSVP:** Email delivery + WhatsApp/clipboard backup guarantee Abdel gets her exact day, plan, and movie pick.
4. **Effortlessly editable by Abdel:** Movie data, trailers, copy, and Abdel's photo live in clear, well-commented paths.
