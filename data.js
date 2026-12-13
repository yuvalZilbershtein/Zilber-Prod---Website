/* ------------------------------------------------------------------
   ZILBER PROD — site content.  Edit this file; no need to touch the HTML.
   ------------------------------------------------------------------ */

// Your Samply portfolio link, reused below for every track that doesn't have its own link.
const samplyLink = "https://samply.app/p/Glq9ohy7qOB84VKtRD0G?token=21ffd6bf-007d-4bbc-9d20-f0c331dc17be&si=Cz8MDfQnCJbjkkBBUok4kr0NbhA3";

window.SITE = {
  // Contact — replace the placeholders. Leave a link as "" to hide it.
  contact: {
    phoneDisplay: "054-395-6998",
    phoneLink: "tel:+972543956998",
    whatsapp: "https://wa.me/972543956998",
    instagram: "https://www.instagram.com/yuval_zilbershtein/",
    spotify: "",
    youtube: "",
    email: ""
  },

  // Portfolio. Add / remove / reorder freely — the grid rebuilds itself.
  //   cover: path to an image, e.g. "assets/covers/c01-cows.jpg" ("" = dark placeholder)
  //   link : Samply / Spotify / YouTube link ("" = no listen button)
  //   role : what you did on it
  // NOTE: same Samply link used for every "link" below — swap in per-track links if you have them.
  projects: [
    { title: "מצלמות", artist: "איתי עברון", role: "הפקה, מיקס ומאסטרינג", year: "", cover: "assets/covers/c01-cows.webp", link: samplyLink },
    { title: "תמונות (איפי)", artist: "איתי עברון", role: "מיקס ומאסטרינג", year: "בקרוב", cover: "assets/covers/c02-contact-sheet.webp", link: "" },
    { title: "לחזור כבר הביתה", artist: "אפרת גוש", role: "מיקס ומאסטרינג", year: "", cover: "assets/covers/c03-lachzor-kvar-habaita.webp", link: samplyLink },
    { title: "מחפש אהבה", artist: "גוזי", role: "מיקס ומאסטרינג", year: "", cover: "assets/covers/c04-mechapes-ahava.webp", link: samplyLink },
    { title: "המילים שלי אוצר", artist: "גוזי", role: "מיקס ומאסטרינג", year: "", cover: "assets/covers/c05-hamilim-sheli-otzar.webp", link: samplyLink },
    { title: "בשקט", artist: "חמישה לאחת", role: "מיקס ומאסטרינג", year: "", cover: "assets/covers/c06-biglalcha.webp", link: samplyLink },
    { title: "לא יציבה נפשית", artist: "גוזי", role: "מיקס ומאסטרינג", year: "", cover: "assets/covers/c07-lo-yatziva-nafshit.webp", link: samplyLink },
    { title: "כל הדרכים מובילות לצפון", artist: "זילבר", role: "הפקה, מיקס ומאסטרינג", year: "", cover: "assets/covers/c08-kol-hadrachim.webp", link: samplyLink },
    { title: "Geo", artist: "", role: "מיקס ומאסטרינג", year: "בקרוב", cover: "assets/covers/c09-geo.webp", link: "" },
    { title: "איתה", artist: "יאיר קליין", role: "מיקס ומאסטרינג", year: "", cover: "assets/covers/c10-eyta.webp", link: samplyLink },
    { title: "מגדלור", artist: "מור רום", role: "הפקה, מיקס ומאסטרינג", year: "", cover: "assets/covers/c11-migdalor.webp", link: samplyLink },
    { title: "נשתוק ונמשיך (לייב)", artist: "נדי", role: "מיקס ומאסטרינג", year: "", cover: "assets/covers/c12-matzlemot.webp", link: samplyLink },
    { title: "אור, אור", artist: "עדי נוי", role: "מיקס ומאסטרינג", year: "", cover: "assets/covers/c13-beach-glow.webp", link: samplyLink },
    { title: "הסוס הלבן", artist: "עדי נוי", role: "מיקס ומאסטרינג", year: "בקרוב", cover: "assets/covers/c14-hasus-halavan.webp", link: "" },
    { title: "שירים שכתבתי ברכבת (איפי)", artist: "עדי נוי", role: "מיקס ומאסטרינג", year: "בקרוב", cover: "assets/covers/c15-car-window.webp", link: "" }
  ],

  // Full-bleed studio images (leave "" for the dark placeholder)
  images: {
    hero: "assets/hero.webp",
    band: "assets/band.webp",
    portrait: "assets/portrait.webp",
    lessons: "assets/lessons.webp"
  }
};
