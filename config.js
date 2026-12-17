/**
 * Easy-to-edit config for Abdel & Nathaly's weekend invite.
 */
window.INVITE_CONFIG = {
  senderName: "Abdel",
  recipientName: "Nathaly",
  recipientEmail: "abdalrhman7mida@gmail.com",

  // Optional: add your phone number with country code (e.g. "491701234567") to open WhatsApp directly to your chat
  whatsappNumber: "",

  // Pink Christmas closing deadline (Sunday Dec 20, 2026 at 22:00 CET)
  marketDeadlineISO: "2026-12-20T22:00:00+01:00",

  media: {
    welcomeVideo: "assets/videos/bunny-peek.mp4",
    welcomePoster: "assets/videos/bunny-peek-poster.webp",
    nopeVideo: "assets/videos/pepe-weekend.mp4",
    nopePoster: "assets/videos/pepe-weekend-poster.webp",
    celebrateVideo: "assets/videos/puppy-conga.mp4",
    celebratePoster: "assets/videos/puppy-conga-poster.webp",
    celebrateAudio: "assets/celebration-kulikitaka.mp3",
    // Optional personal sad selfie slot: drop your photo at assets/abdel-sad.jpg and change src below
    sadStickerSrc: ""
  },

  days: [
    {
      id: "friday",
      title: "Friday",
      date: "Dec 18",
      note: "Chill start to the weekend"
    },
    {
      id: "saturday",
      title: "Saturday",
      date: "Dec 19",
      note: "Best day for Pink Christmas"
    },
    {
      id: "sunday",
      title: "Sunday",
      date: "Dec 20",
      note: "Pink Market's final night"
    }
  ],

  plans: {
    horror: {
      id: "horror",
      title: "Horror Movie + Chocolate",
      subtitle: "Cozy blankets, chocolate fondue & a scary movie",
      image: "assets/movie-night-deserts.webp",
      imageAlt: "Chocolate fondue mug with dipped marshmallows, berries, and wafers"
    },
    market: {
      id: "market",
      title: "Pink Christmas Market",
      subtitle: "Stephansplatz lights & warm drinks before it closes Dec 20",
      image: "assets/pink-christmas.webp",
      imageAlt: "Evening crowd beneath glowing pink lantern orbs at Munich Pink Christmas market"
    }
  },

  // 3 movie picks (no trailers — just swap titles, taglines, or poster paths whenever you want)
  movies: [
    {
      id: "talk-to-me",
      title: "Talk to Me",
      year: "2023",
      vibe: "Supernatural chaos, zero boring slow parts",
      poster: "assets/poster-talk-to-me.webp"
    },
    {
      id: "black-phone",
      title: "The Black Phone",
      year: "2022",
      vibe: "Creepy 70s thriller with Ethan Hawke",
      poster: "assets/poster-black-phone.webp"
    },
    {
      id: "get-out",
      title: "Get Out",
      year: "2017",
      vibe: "Twisted psychological horror masterpiece",
      poster: "assets/poster-get-out.webp"
    }
  ]
};
