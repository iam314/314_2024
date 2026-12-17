// Store products — extracted from store/index.kit + store/<slug>/index.kit
export interface Product {
  slug: string; href: string; aria: string; thumb: string; thumbWidth: number; thumbHeight: number; thumbAlt: string; name: string; type: string; price: string;
  /** Set true to keep the product page live but hide the card from /store/. */
  hidden?: boolean;
}

export const products: Product[] = [
  {
    "slug": "stray-print",
    "href": "/store/stray-print/",
    "aria": "Stray Giclée Print — €40",
    "thumb": "/images/store/stray/stray_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "Stray giclée print by Lyudmil Dachev",
    "name": "Stray",
    "type": "Giclée print",
    "price": "€40"
  },
  // --- New prints for the upcoming art show -------------------------------
  {
    "slug": "journal-2-print",
    "href": "/store/journal-2-print/",
    "aria": "Journal 2 (2025-2026) Print — from €30",
    "thumb": "/images/store/journal-2/journal-2_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "Journal 2 (2025-2026) print by Lyudmil Dachev",
    "name": "Journal 2 (2025-2026)",
    "type": "Print",
    "price": "€65"
  },
  {
    "slug": "winner-print",
    "href": "/store/winner-print/",
    "aria": "Winner Print — €30",
    "thumb": "/images/store/winner/winner_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "Winner print by Lyudmil Dachev",
    "name": "Winner",
    "type": "Print",
    "price": "€30"
  },
  {
    "slug": "money-print",
    "href": "/store/money-print/",
    "aria": "Money Print — €30",
    "thumb": "/images/store/money/money_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "Money print by Lyudmil Dachev",
    "name": "Money",
    "type": "Print",
    "price": "€30"
  },
  {
    "slug": "peace-print",
    "href": "/store/peace-print/",
    "aria": "Peace Print — €30",
    "thumb": "/images/store/peace/peace_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "Peace print by Lyudmil Dachev",
    "name": "Peace",
    "type": "Print",
    "price": "€30"
  },
  {
    "slug": "happy-day-print",
    "href": "/store/happy-day-print/",
    "aria": "Happy day Print — €30",
    "thumb": "/images/store/happy-day/happy-day_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "Happy day print by Lyudmil Dachev",
    "name": "Happy day",
    "type": "Print",
    "price": "€30"
  },
  {
    // Thumbnail is the final Journal 1 artwork. Gallery + copy on the product
    // page (productPages.ts) still needs the real Journal 1 images/video.
    "slug": "journal-1-print",
    "href": "/store/journal-1-print/",
    "aria": "Journal 1 (2024-2025) Print — from €20",
    "thumb": "/images/store/journal-1/journal-1_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "Journal 1 print by Lyudmil Dachev",
    "name": "Journal 1 (2024-2025)",
    "type": "Print",
    "price": "€45"
  },
  {
    "slug": "blabla-bla-print",
    "href": "/store/blabla-bla-print/",
    "aria": "Blabla bla Print — from €30",
    "thumb": "/images/store/blabla-bla/blabla-bla_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "Blabla bla print by Lyudmil Dachev",
    "name": "Blabla bla",
    "type": "Print",
    "price": "€65"
  },
  // --- 314 x Phine tote bags ----------------------------------------------
  {
    "slug": "314-phine-tote",
    "href": "/store/314-phine-tote/",
    "aria": "314 x Phine Printed Tote Bag — €20",
    "thumb": "/images/store/314-phine-tote/314-phine-tote_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "314 x Phine printed tote bag by Lyudmil Dachev — black cotton tote covered in white hand-drawn artwork",
    "name": "314 x Phine",
    "type": "Printed tote bag",
    "price": "€20"
  },
  {
    "slug": "314-phine-tote-2",
    "href": "/store/314-phine-tote-2/",
    "aria": "314 x Phine Badge Tote Bag — €25",
    "thumb": "/images/store/314-phine-tote-2/314-phine-tote-2_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "314 x Phine badge tote bag by Lyudmil Dachev — plain black tote with the Phine woven badge",
    "name": "314 x Phine",
    "type": "Badge tote bag",
    "price": "€25"
  },
  {
    "slug": "horizon-print",
    "href": "/store/horizon-print/",
    "aria": "The Horizon Hand-Pulled Screen Print — €9",
    "thumb": "/images/store/thehorizon/thehorizon_thumb.avif",
    "thumbWidth": 800,
    "thumbHeight": 800,
    "thumbAlt": "The Horizon hand-pulled screen print by Lyudmil Dachev",
    "name": "The horizon",
    "type": "Hand pulled screen print",
    "price": "€9"
  },
  {
    "slug": "kiss-print",
    "href": "/store/kiss-print/",
    "aria": "The Kiss Screen Print — Sold Out",
    "thumb": "/images/store/thekiss/thekiss_thumb.avif",
    "thumbWidth": 600,
    "thumbHeight": 600,
    "thumbAlt": "The Kiss hand-pulled screen print by Lyudmil Dachev",
    "name": "The kiss",
    "type": "Hand pulled screen print",
    "price": "<span style=\"text-decoration: line-through;\">€40</span> SOLD OUT"
  },
  {
    "slug": "314blok-font",
    "href": "/store/314blok-font/",
    "aria": "314 Blok Display Font — €10",
    "thumb": "/images/store/314blok/314blok.avif",
    "thumbWidth": 600,
    "thumbHeight": 600,
    "thumbAlt": "314 Blok display typeface by Lyudmil Dachev",
    "name": "314 blok",
    "type": "Display font",
    "price": "€10"
  },
  {
    "slug": "314bits-font",
    "href": "/store/314bits-font/",
    "aria": "314 Bits Display Font — from €10",
    "thumb": "/images/store/314bits/314bits.avif",
    "thumbWidth": 600,
    "thumbHeight": 600,
    "thumbAlt": "314 Bits geometric display typeface by Lyudmil Dachev",
    "name": "314 bits",
    "type": "Display font",
    "price": "€20"
  },
  {
    "slug": "flag-icons",
    "href": "/store/flag-icons/",
    "aria": "Flag Icons and Animations — Pay what you want",
    "thumb": "/images/store/flags/flags_thumb.gif",
    "thumbWidth": 600,
    "thumbHeight": 600,
    "thumbAlt": "Minimal flag icon set by Lyudmil Dachev",
    "name": "Flag icons",
    "type": "Icons and animations",
    "price": "€0+"
  }
];
