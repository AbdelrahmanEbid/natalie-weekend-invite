# CITA-MATÓN — Abdel → Natalie Weekend Invite (Dec 18–20, 2026)

Interactive bilingual weekend invitation for **Natalie** built with plain static HTML, CSS, and vanilla JavaScript for GitHub Pages.

## Quick Customization (`config.js`)

Everything Abdel might want to swap lives in [`config.js`](config.js):

1. **Swap the 3 starter movies & YouTube trailers:**
   Edit the `movies` array in `config.js` (`title`, `year`, `runtime`, `vibe`, `note`, `thumb`, and `youtubeId` — the part after `v=` in a YouTube URL).
2. **Add your own sad reaction photo:**
   Drop your photo into `assets/abdel-sad.jpg` and change `sadSticker.src` in `config.js` from `"assets/sad-fallback.webp"` to `"assets/abdel-sad.jpg"`.
3. **First-time Email Activation (FormSubmit.co):**
   Natalie's submission posts via AJAX to `https://formsubmit.co/ajax/abdalrhman7mida@gmail.com`. On the very first test submission from the live URL, FormSubmit sends a 1-click activation email to `abdalrhman7mida@gmail.com` — click **Activate Form** once and every future pick arrives directly in your inbox (plus instant WhatsApp & Copy-summary backup buttons are always shown).
4. **Optional WhatsApp Direct Chat:**
   Set `whatsappNumber` in `config.js` (e.g. `"491701234567"`) so the WhatsApp backup button opens directly to your chat.
