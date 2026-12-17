/**
 * Easy-to-edit invitation config for Abdel & Natalie.
 * Swap movie titles, YouTube URLs/IDs, dates, or Abdel's sad photo here.
 */
window.INVITE_CONFIG = {
  senderName: "Abdel",
  recipientName: "Natalie",
  recipientEmail: "abdalrhman7mida@gmail.com",

  // Optional: add your phone with country code (e.g. "491701234567") to direct-open your WhatsApp chat
  whatsappNumber: "",

  soundtrack: {
    src: "assets/mi-pan-su-su-sum.mp3",
    label: "Mi Pan Su Su Sum"
  },

  // Swap to "assets/abdel-sad.jpg" once you add your sad selfie to the assets/ folder
  sadSticker: {
    src: "assets/sad-fallback.webp",
    alt: "Dramatic sad reaction sticker pretending Abdel is heartbroken",
    caption: "POV: Abdel right now si dices que no 🥺💔",
    subcaption: "Dale una oportunidad al finde, porfa — habrá chocolate y cero drama."
  },

  // Munich Pink Christmas closing deadline (Sunday Dec 20, 2026 at 22:00 CET)
  marketDeadlineISO: "2026-12-20T22:00:00+01:00",

  days: [
    {
      id: "friday",
      label: "Fri Dec 18",
      spanishTag: "Viernes chill",
      badge: "Cosy kickoff",
      reactions: {
        horror: "Viernes 18 + Horror & Chocolate? Modo manta, fondue y cero estrés 🍫🛋️",
        market: "Viernes 18 en Pink Christmas? Luces rosas, Glühwein y arranque de finde 🎄✨"
      }
    },
    {
      id: "saturday",
      label: "Sat Dec 19",
      spanishTag: "Sábado estrella",
      badge: "Best for Market",
      reactions: {
        horror: "Sábado 19 de peli de terror y chocolate? Noche de mantas + sustos 👻🍫",
        market: "Sábado 19!! Catching Pink Christmas right before closing day + luces rosas 🎄💗"
      }
    },
    {
      id: "sunday",
      label: "Sun Dec 20",
      spanishTag: "Domingo final",
      badge: "Last day · 10 PM",
      reactions: {
        horror: "Domingo 20 cozy de terror y chocolate — plan perfecto para cerrar el finde 🍫🌙",
        market: "Domingo 20 — último día del Pink Christmas (hasta las 22h), ¡no se nos escapa! 🎄🔥"
      }
    }
  ],

  plans: {
    horror: {
      id: "horror",
      title: "Horror Movie + Chocolate",
      spanishSub: "Peli de miedo, chocolate y cero spoilers",
      summary: "My place, comfy blankets, way too much chocolate, and your pick from 3 starter horror trailers.",
      image: "assets/movie-night-deserts.webp",
      imageAlt: "Cozy chocolate fondue mug with dipped marshmallows, raspberries, and wafers",
      extrasLabel: "Also sneak in a quick walk or hot drinks before the movie?"
    },
    market: {
      id: "market",
      title: "Pink Christmas Market",
      spanishSub: "Stephansplatz · cierre 20 dic",
      summary: "Outdoor evening lights, Glühwein or hot cocoa, festive music, and catching Munich's Pink Christmas before Sunday's closing night.",
      image: "assets/pink-christmas.webp",
      imageAlt: "Evening crowd beneath glowing pink lantern orbs at Munich Pink Christmas market",
      highlights: [
        "Stephansplatz (Glockenbachviertel)",
        "Last weekend — closes Sun Dec 20 at 10 PM",
        "Glühwein, roasted almonds & outdoor winter vibe"
      ],
      extrasLabel: "Come back after for chocolate + one horror movie?"
    }
  },

  // 3 temporary starter picks — replace any title, vibe note, thumbnail, or youtubeId whenever you want!
  movies: [
    {
      id: "talk-to-me",
      title: "Talk to Me",
      year: "2023",
      runtime: "95 min",
      vibe: "Supernatural chaos · zero boring filler",
      note: "High-energy Aussie horror — perfect excuse to grab the chocolate bowl every 5 minutes.",
      thumb: "assets/trailer-talk-to-me.webp",
      youtubeId: "aLAKJu9aJys"
    },
    {
      id: "black-phone",
      title: "The Black Phone",
      year: "2022",
      runtime: "103 min",
      vibe: "Creepy 70s thriller · tense not gross",
      note: "Ethan Hawke in a creepy mask + gripping mystery without nonstop cheap gore.",
      thumb: "assets/trailer-black-phone.webp",
      youtubeId: "3eGP6im8AZA"
    },
    {
      id: "quiet-place",
      title: "A Quiet Place",
      year: "2018",
      runtime: "90 min",
      vibe: "Edge-of-seat tension · iconic silence",
      note: "Zero talking allowed... except whispering commentary while unwrapping chocolate.",
      thumb: "assets/trailer-quiet-place.webp",
      youtubeId: "WR7cc5t7tv8"
    }
  ]
};
