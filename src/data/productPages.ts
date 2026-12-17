// Store product pages — single source of truth for the galleries and the
// Product structured data.
//
// Each product page renders its two Swiper sliders (thumbnails + main) from
// `gallery`, so an image is described exactly once. Thumbnails are rendered as
// decorative duplicates (alt="" + aria-hidden), which is why only `alt` needs
// to be written for the main slide.

export interface GalleryImage {
  type: 'image';
  /** Main slide source. */
  src: string;
  width: number;
  height: number;
  /** Descriptive alt text for the main slide. */
  alt: string;
  /** Optional separate thumbnail file; defaults to `src`. */
  thumbSrc?: string;
  thumbWidth?: number;
  thumbHeight?: number;
}

export interface GalleryVideo {
  type: 'video';
  src: string;
  width: number;
  height: number;
  poster: string;
  /** Descriptive label for the main slide (applied as aria-label on <video>). */
  alt: string;
  thumbSrc: string;
  thumbWidth: number;
  thumbHeight: number;
}

export type GalleryItem = GalleryImage | GalleryVideo;

export interface ProductSchema {
  sku: string;
  category: string;
  productType: 'physical' | 'digital';
  /** Medium / support, e.g. "Hahnemühle Photo Rag® Bright White". */
  material?: string;
  size?: string;
  /**
   * For pay-what-you-want products: the lowest accepted amount. Emitted as a
   * PriceSpecification so `price` stays a plain number ("0+" is not valid).
   */
  minPrice?: string;
  /** Extra factual specs surfaced to search + answer engines. */
  additionalProperty?: { name: string; value: string }[];
  /** Absolute-path images used for schema.org Product.image (first = primary). */
  images: string[];
  /**
   * Individual selling options (e.g. print sizes). When present the schema emits
   * an AggregateOffer with low/high price + one Offer per variant, so rich
   * results can show the full "€X–€Y" range instead of a single anonymous price.
   */
  offers?: { name: string; price: number }[];
}

export interface ProductPage {
  gallery: GalleryItem[];
  schema: ProductSchema;
}

export const productPages: Record<string, ProductPage> = {
  'stray-print': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/stray/stray-1.avif',
        width: 1006,
        height: 1174,
        alt: 'Stray — limited edition giclée print by Lyudmil Dachev, 30 × 40 cm / 11.8 × 15.7 in',
      },
      {
        type: 'image',
        src: '/images/store/stray/stray-2.avif',
        width: 1006,
        height: 1174,
        alt: 'Stray giclée print — detail 1',
      },
      {
        type: 'image',
        src: '/images/store/stray/stray-3.avif',
        width: 1006,
        height: 1174,
        alt: 'Stray giclée print — detail 2',
      },
      {
        type: 'video',
        src: '/images/store/stray/stray.mp4',
        width: 720,
        height: 1280,
        poster: '/images/store/stray/stray-video-poster.avif',
        alt: 'Film of the Stray giclée print by Lyudmil Dachev',
        thumbSrc: '/images/store/stray/stray-video-thumb.avif',
        thumbWidth: 800,
        thumbHeight: 800,
      },
    ],
    schema: {
      sku: 'STRAY-GICLEE-30X40',
      category: 'Art prints',
      productType: 'physical',
      material: 'Hahnemühle Photo Rag® Bright White fine art paper',
      size: '30 × 40 cm / 11.8 × 15.7 in',
      additionalProperty: [
        { name: 'Print technique', value: 'Fine art giclée' },
        { name: 'Signed', value: 'Numbered and hand-signed by the artist in graphite' },
        { name: 'Dimensions', value: '30 × 40 cm / 11.8 × 15.7 in' },
      ],
      images: [
        '/images/store/stray/stray-1.avif',
        '/images/store/stray/stray-2.avif',
        '/images/store/stray/stray-3.avif',
      ],
    },
  },

  // --- New prints for the upcoming art show -------------------------------
  // Galleries point at generated placeholder images. Swap the paths in each
  // entry for the real artwork. Sizes are set; material / print technique still
  // needs filling in once the edition is finalised. The `images` array must
  // mirror `gallery`.
  'peace-print': {
    gallery: [
      { type: 'image', src: '/images/store/peace/peace-1.avif', width: 1006, height: 1174, alt: 'Peace — print by Lyudmil Dachev on premium matte photo paper' },
      { type: 'image', src: '/images/store/peace/peace-2.avif', width: 1006, height: 1174, alt: 'Peace print by Lyudmil Dachev — detail 1' },
      { type: 'image', src: '/images/store/peace/peace-3.avif', width: 1006, height: 1174, alt: 'Peace print by Lyudmil Dachev — detail 2' },
      { type: 'image', src: '/images/store/peace/peace-4.avif', width: 1006, height: 1174, alt: 'Peace print by Lyudmil Dachev — detail 3' },
    ],
    schema: {
      sku: 'PEACE-PRINT',
      category: 'Art prints',
      productType: 'physical',
      material: 'Premium matte photo paper, 180 g/m²',
      size: '30 × 40 cm / 11.8 × 15.7 in',
      additionalProperty: [
        { name: 'Print technique', value: 'Full-colour inkjet print with a smooth, non-reflective finish' },
        { name: 'Dimensions', value: '30 × 40 cm / 11.8 × 15.7 in' },
        { name: 'Signed', value: 'Hand-signed by the artist in graphite' },
      ],
      images: [
        '/images/store/peace/peace-1.avif',
        '/images/store/peace/peace-2.avif',
        '/images/store/peace/peace-3.avif',
        '/images/store/peace/peace-4.avif',
      ],
    },
  },

  'winner-print': {
    gallery: [
      { type: 'image', src: '/images/store/winner/winner-1.avif', width: 1006, height: 1174, alt: 'Winner — print by Lyudmil Dachev on premium matte photo paper' },
      { type: 'image', src: '/images/store/winner/winner-2.avif', width: 1006, height: 1174, alt: 'Winner print by Lyudmil Dachev — detail 1' },
      { type: 'image', src: '/images/store/winner/winner-3.avif', width: 1006, height: 1174, alt: 'Winner print by Lyudmil Dachev — detail 2' },
      { type: 'image', src: '/images/store/winner/winner-4.avif', width: 1006, height: 1174, alt: 'Winner print by Lyudmil Dachev — detail 3' },
      { type: 'image', src: '/images/store/winner/winner-5.avif', width: 1006, height: 1174, alt: 'Winner print by Lyudmil Dachev — detail 4' },
    ],
    schema: {
      sku: 'WINNER-PRINT',
      category: 'Art prints',
      productType: 'physical',
      material: 'Premium matte photo paper, 180 g/m²',
      size: '30 × 40 cm / 11.8 × 15.7 in',
      additionalProperty: [
        { name: 'Print technique', value: 'Full-colour inkjet print with a smooth, non-reflective finish' },
        { name: 'Dimensions', value: '30 × 40 cm / 11.8 × 15.7 in' },
        { name: 'Signed', value: 'Hand-signed by the artist in graphite' },
      ],
      images: [
        '/images/store/winner/winner-1.avif',
        '/images/store/winner/winner-2.avif',
        '/images/store/winner/winner-3.avif',
        '/images/store/winner/winner-4.avif',
        '/images/store/winner/winner-5.avif',
      ],
    },
  },

  'money-print': {
    gallery: [
      { type: 'image', src: '/images/store/money/money-1.avif', width: 1006, height: 1174, alt: 'Money — print by Lyudmil Dachev on premium matte photo paper' },
      { type: 'image', src: '/images/store/money/money-2.avif', width: 1006, height: 1174, alt: 'Money print by Lyudmil Dachev — detail 1' },
      { type: 'image', src: '/images/store/money/money-3.avif', width: 1006, height: 1174, alt: 'Money print by Lyudmil Dachev — detail 2' },
      { type: 'image', src: '/images/store/money/money-4.avif', width: 1006, height: 1174, alt: 'Money print by Lyudmil Dachev — detail 3' },
    ],
    schema: {
      sku: 'MONEY-PRINT',
      category: 'Art prints',
      productType: 'physical',
      material: 'Premium matte photo paper, 180 g/m²',
      size: '30 × 40 cm / 11.8 × 15.7 in',
      additionalProperty: [
        { name: 'Print technique', value: 'Full-colour inkjet print with a smooth, non-reflective finish' },
        { name: 'Dimensions', value: '30 × 40 cm / 11.8 × 15.7 in' },
        { name: 'Signed', value: 'Hand-signed by the artist in graphite' },
      ],
      images: [
        '/images/store/money/money-1.avif',
        '/images/store/money/money-2.avif',
        '/images/store/money/money-3.avif',
        '/images/store/money/money-4.avif',
      ],
    },
  },

  'happy-day-print': {
    gallery: [
      { type: 'image', src: '/images/store/happy-day/happy-day-1.avif', width: 1006, height: 1174, alt: 'Happy day — light version print by Lyudmil Dachev on premium matte photo paper' },
      { type: 'image', src: '/images/store/happy-day/happy-day-2.avif', width: 1006, height: 1174, alt: 'Happy day print by Lyudmil Dachev — light version detail 1' },
      { type: 'image', src: '/images/store/happy-day/happy-day-3.avif', width: 1006, height: 1174, alt: 'Happy day print by Lyudmil Dachev — light version detail 2' },
      { type: 'image', src: '/images/store/happy-day/happy-day-4.avif', width: 1006, height: 1174, alt: 'Happy day — dark version print by Lyudmil Dachev on premium matte photo paper' },
      { type: 'image', src: '/images/store/happy-day/happy-day-5.avif', width: 1006, height: 1174, alt: 'Happy day print by Lyudmil Dachev — dark version detail 1' },
      { type: 'image', src: '/images/store/happy-day/happy-day-6.avif', width: 1006, height: 1174, alt: 'Happy day print by Lyudmil Dachev — dark version detail 2' },
    ],
    schema: {
      sku: 'HAPPY-DAY-PRINT',
      category: 'Art prints',
      productType: 'physical',
      material: 'Premium matte photo paper, 180 g/m²',
      size: '30 × 40 cm / 11.8 × 15.7 in',
      additionalProperty: [
        { name: 'Print technique', value: 'Full-colour inkjet print with a smooth, non-reflective finish' },
        { name: 'Dimensions', value: '30 × 40 cm / 11.8 × 15.7 in' },
        { name: 'Versions', value: 'Light, Dark' },
        { name: 'Signed', value: 'Hand-signed by the artist in graphite' },
      ],
      images: [
        '/images/store/happy-day/happy-day-1.avif',
        '/images/store/happy-day/happy-day-2.avif',
        '/images/store/happy-day/happy-day-3.avif',
        '/images/store/happy-day/happy-day-4.avif',
        '/images/store/happy-day/happy-day-5.avif',
        '/images/store/happy-day/happy-day-6.avif',
      ],
    },
  },

  'journal-2-print': {
    gallery: [
      { type: 'image', src: '/images/store/journal-2/journal-2-1.avif', width: 1006, height: 1174, alt: 'Journal 2 (2025-2026) — print by Lyudmil Dachev on premium matte photo paper' },
      { type: 'image', src: '/images/store/journal-2/journal-2-2.avif', width: 1006, height: 1174, alt: 'Journal 2 (2025-2026) print by Lyudmil Dachev — detail 1' },
      { type: 'image', src: '/images/store/journal-2/journal-2-3.avif', width: 1006, height: 1174, alt: 'Journal 2 (2025-2026) print by Lyudmil Dachev — detail 2' },
      { type: 'image', src: '/images/store/journal-2/journal-2-4.avif', width: 1006, height: 1174, alt: 'Journal 2 (2025-2026) print by Lyudmil Dachev — detail 3' },
      { type: 'image', src: '/images/store/journal-2/journal-2-5.avif', width: 1006, height: 1174, alt: 'Journal 2 (2025-2026) print by Lyudmil Dachev — detail 4' },
      { type: 'image', src: '/images/store/journal-2/journal-2-6.avif', width: 1006, height: 1174, alt: 'Journal 2 (2025-2026) print by Lyudmil Dachev — detail 5' },
    ],
    schema: {
      sku: 'JOURNAL2-PRINT',
      category: 'Art prints',
      productType: 'physical',
      material: 'Premium matte photo paper, 180 g/m²',
      additionalProperty: [
        { name: 'Print technique', value: 'Full-colour inkjet print with a smooth, non-reflective finish' },
        { name: 'Sizes', value: '30 × 40 cm / 11.8 × 15.7 in, 50 × 70 cm / 19.7 × 27.6 in, 70 × 100 cm / 27.6 × 39.4 in' },
        { name: 'Signed', value: 'Hand-signed by the artist in graphite' },
      ],
      images: [
        '/images/store/journal-2/journal-2-1.avif',
        '/images/store/journal-2/journal-2-2.avif',
        '/images/store/journal-2/journal-2-3.avif',
        '/images/store/journal-2/journal-2-4.avif',
        '/images/store/journal-2/journal-2-5.avif',
        '/images/store/journal-2/journal-2-6.avif',
      ],
      offers: [
        { name: '30 × 40 cm / 11.8 × 15.7 in', price: 30 },
        { name: '50 × 70 cm / 19.7 × 27.6 in', price: 45 },
        { name: '70 × 100 cm / 27.6 × 39.4 in', price: 65 },
      ],
    },
  },

  'journal-1-print': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/journal-1/journal-1-1.avif',
        width: 1006,
        height: 1174,
        alt: 'Journal 1 — open edition print by Lyudmil Dachev, printed on premium matte photo paper',
      },
      {
        type: 'image',
        src: '/images/store/journal-1/journal-1-2.avif',
        width: 1006,
        height: 1174,
        alt: 'Journal 1 print — detail 1',
      },
      {
        type: 'image',
        src: '/images/store/journal-1/journal-1-3.avif',
        width: 1006,
        height: 1174,
        alt: 'Journal 1 print — detail 2',
      },
      {
        type: 'image',
        src: '/images/store/journal-1/journal-1-4.avif',
        width: 1006,
        height: 1174,
        alt: 'Journal 1 print — detail 3',
      },
      {
        type: 'video',
        src: '/images/store/journal-1/journal-1.mp4',
        width: 720,
        height: 1280,
        poster: '/images/store/journal-1/journal-1-video-poster.avif',
        alt: 'Film of the Journal 1 print by Lyudmil Dachev',
        thumbSrc: '/images/store/journal-1/journal-1-video-thumb.avif',
        thumbWidth: 800,
        thumbHeight: 800,
      },
    ],
    schema: {
      sku: 'JOURNAL1-PRINT',
      category: 'Art prints',
      productType: 'physical',
      material: 'Premium matte photo paper, 180 g/m²',
      additionalProperty: [
        { name: 'Print technique', value: 'Full-colour inkjet print with a smooth, non-reflective finish' },
        { name: 'Sizes', value: '20 × 20 cm / 7.9 × 7.9 in, 30 × 30 cm / 11.8 × 11.8 in, 50 × 50 cm / 19.7 × 19.7 in' },
        { name: 'Signed', value: 'Hand-signed by the artist in graphite' },
      ],
      images: [
        '/images/store/journal-1/journal-1-1.avif',
        '/images/store/journal-1/journal-1-2.avif',
        '/images/store/journal-1/journal-1-3.avif',
        '/images/store/journal-1/journal-1-4.avif',
      ],
      offers: [
        { name: '20 × 20 cm / 7.9 × 7.9 in', price: 20 },
        { name: '30 × 30 cm / 11.8 × 11.8 in', price: 30 },
        { name: '50 × 50 cm / 19.7 × 19.7 in', price: 45 },
      ],
    },
  },

  // PLACEHOLDER: temporary name. Rename this key and the paths when the real
  // title is set (see the matching note in products.ts).
  'blabla-bla-print': {
    gallery: [
      { type: 'image', src: '/images/store/blabla-bla/blabla-bla-1.avif', width: 1006, height: 1174, alt: 'Blabla bla — print by Lyudmil Dachev on premium matte photo paper' },
      { type: 'image', src: '/images/store/blabla-bla/blabla-bla-2.avif', width: 1006, height: 1174, alt: 'Blabla bla print by Lyudmil Dachev — detail 1' },
      { type: 'image', src: '/images/store/blabla-bla/blabla-bla-3.avif', width: 1006, height: 1174, alt: 'Blabla bla print by Lyudmil Dachev — detail 2' },
      { type: 'image', src: '/images/store/blabla-bla/blabla-bla-4.avif', width: 1006, height: 1174, alt: 'Blabla bla print by Lyudmil Dachev — detail 3' },
      { type: 'image', src: '/images/store/blabla-bla/blabla-bla-5.avif', width: 1006, height: 1174, alt: 'Blabla bla print by Lyudmil Dachev — detail 4' },
      { type: 'image', src: '/images/store/blabla-bla/blabla-bla-6.avif', width: 1006, height: 1174, alt: 'Blabla bla print by Lyudmil Dachev — detail 5' },
      { type: 'image', src: '/images/store/blabla-bla/blabla-bla-7.avif', width: 1006, height: 1174, alt: 'Blabla bla print by Lyudmil Dachev — detail 6' },
    ],
    schema: {
      sku: 'BLABLA-BLA-PRINT',
      category: 'Art prints',
      productType: 'physical',
      material: 'Premium matte photo paper, 180 g/m²',
      additionalProperty: [
        { name: 'Print technique', value: 'Full-colour inkjet print with a smooth, non-reflective finish' },
        { name: 'Sizes', value: '40 × 30 cm / 15.7 × 11.8 in, 70 × 50 cm / 27.6 × 19.7 in, 100 × 70 cm / 39.4 × 27.6 in' },
        { name: 'Signed', value: 'Hand-signed by the artist in graphite' },
      ],
      images: [
        '/images/store/blabla-bla/blabla-bla-1.avif',
        '/images/store/blabla-bla/blabla-bla-2.avif',
        '/images/store/blabla-bla/blabla-bla-3.avif',
        '/images/store/blabla-bla/blabla-bla-4.avif',
        '/images/store/blabla-bla/blabla-bla-5.avif',
        '/images/store/blabla-bla/blabla-bla-6.avif',
        '/images/store/blabla-bla/blabla-bla-7.avif',
      ],
      offers: [
        { name: '40 × 30 cm / 15.7 × 11.8 in', price: 30 },
        { name: '70 × 50 cm / 27.6 × 19.7 in', price: 45 },
        { name: '100 × 70 cm / 39.4 × 27.6 in', price: 65 },
      ],
    },
  },

  'kiss-print': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/thekiss/thekiss-1.avif',
        width: 1006,
        height: 1174,
        alt: 'The Kiss — limited edition hand-pulled screen print by Lyudmil Dachev, 40 × 50 cm / 15.7 × 19.7 in',
      },
      {
        type: 'image',
        src: '/images/store/thekiss/thekiss-2.avif',
        width: 1006,
        height: 1174,
        alt: 'The Kiss screen print — detail 1',
      },
      {
        type: 'image',
        src: '/images/store/thekiss/thekiss-3.avif',
        width: 1006,
        height: 1174,
        alt: 'The Kiss screen print — detail 2',
      },
    ],
    schema: {
      sku: 'KISS-SCREENPRINT-40X50',
      category: 'Art prints',
      productType: 'physical',
      material: 'Hand-pulled screen print on paper',
      size: '40 × 50 cm / 15.7 × 19.7 in',
      additionalProperty: [
        { name: 'Print technique', value: 'Hand-pulled screen print' },
        { name: 'Edition', value: 'Limited edition of 9' },
        { name: 'Signed', value: 'Numbered and hand-signed by the artist in graphite' },
        { name: 'Dimensions', value: '40 × 50 cm / 15.7 × 19.7 in' },
      ],
      images: [
        '/images/store/thekiss/thekiss-1.avif',
        '/images/store/thekiss/thekiss-2.avif',
        '/images/store/thekiss/thekiss-3.avif',
      ],
    },
  },

  '314-phine-tote': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/314-phine-tote/314-phine-tote-1.avif',
        width: 1006,
        height: 1174,
        alt: '314 x Phine printed tote bag by Lyudmil Dachev — black cotton tote covered in white hand-drawn artwork, held up by its handles',
      },
      {
        type: 'image',
        src: '/images/store/314-phine-tote/314-phine-tote-2.avif',
        width: 1006,
        height: 1174,
        alt: '314 x Phine printed tote bag by Lyudmil Dachev — the all-over doodle print held against a dark background',
      },
      {
        type: 'image',
        src: '/images/store/314-phine-tote/314-phine-tote-3.avif',
        width: 1006,
        height: 1174,
        alt: '314 x Phine printed tote bag worn over the shoulder',
      },
      {
        type: 'image',
        src: '/images/store/314-phine-tote/314-phine-tote-4.avif',
        width: 1006,
        height: 1174,
        alt: '314 x Phine printed tote bag by Lyudmil Dachev — the full all-over hand-drawn artwork, laid flat',
      },
    ],
    schema: {
      sku: '314-PHINE-TOTE',
      category: 'Tote bags',
      productType: 'physical',
      material: 'Cotton canvas',
      size: 'One size',
      additionalProperty: [
        { name: 'Collaboration', value: '314 x Phine' },
        { name: 'Artwork', value: 'All-over hand-drawn 314 artwork' },
        { name: 'Colour', value: 'Black with white print' },
        { name: 'Label', value: 'Phine woven label' },
      ],
      images: [
        '/images/store/314-phine-tote/314-phine-tote-1.avif',
        '/images/store/314-phine-tote/314-phine-tote-2.avif',
        '/images/store/314-phine-tote/314-phine-tote-3.avif',
        '/images/store/314-phine-tote/314-phine-tote-4.avif',
      ],
    },
  },

  '314-phine-tote-2': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/314-phine-tote-2/314-phine-tote-2-1.avif',
        width: 1006,
        height: 1174,
        alt: '314 x Phine badge tote bag by Lyudmil Dachev — plain black tote with the Phine woven badge, held up',
      },
      {
        type: 'image',
        src: '/images/store/314-phine-tote-2/314-phine-tote-2-2.avif',
        width: 1006,
        height: 1174,
        alt: '314 x Phine badge tote bag worn on the shoulder',
      },
      {
        type: 'image',
        src: '/images/store/314-phine-tote-2/314-phine-tote-2-3.avif',
        width: 1006,
        height: 1174,
        alt: '314 x Phine badge tote bag by Lyudmil Dachev — close-up of the Phine woven badge',
      },
    ],
    schema: {
      sku: '314-PHINE-TOTE-2',
      category: 'Tote bags',
      productType: 'physical',
      material: 'Cotton canvas',
      size: 'One size',
      additionalProperty: [
        { name: 'Collaboration', value: '314 x Phine' },
        { name: 'Badge', value: 'Phine woven badge' },
        { name: 'Inner pocket', value: 'Yes' },
        { name: 'Colour', value: 'Black' },
      ],
      images: [
        '/images/store/314-phine-tote-2/314-phine-tote-2-1.avif',
        '/images/store/314-phine-tote-2/314-phine-tote-2-2.avif',
        '/images/store/314-phine-tote-2/314-phine-tote-2-3.avif',
      ],
    },
  },

  'horizon-print': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/thehorizon/thehorizon_1.avif',
        width: 1006,
        height: 1174,
        alt: 'The horizon — limited edition hand-pulled screen print by Lyudmil Dachev, 25 × 17.5 cm / 9.8 × 6.9 in',
      },
      {
        type: 'image',
        src: '/images/store/thehorizon/thehorizon_2.avif',
        width: 1006,
        height: 1174,
        alt: 'The horizon screen print — detail 1',
      },
    ],
    schema: {
      sku: 'HORIZON-SCREENPRINT-25X17.5',
      category: 'Art prints',
      productType: 'physical',
      material: 'Hand-pulled screen print on paper',
      size: '25 × 17.5 cm / 9.8 × 6.9 in',
      additionalProperty: [
        { name: 'Print technique', value: 'Hand-pulled screen print' },
        { name: 'Edition', value: 'Limited edition of 5' },
        { name: 'Signed', value: 'Numbered and hand-signed by the artist in graphite' },
        { name: 'Dimensions', value: '25 × 17.5 cm / 9.8 × 6.9 in' },
      ],
      images: [
        '/images/store/thehorizon/thehorizon_1.avif',
        '/images/store/thehorizon/thehorizon_2.avif',
      ],
    },
  },

  'flag-icons': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/flags/flags-all.gif',
        width: 1006,
        height: 1174,
        alt: 'Flag Icons — looping animation of all 112 minimal flag icons by Lyudmil Dachev',
      },
      {
        type: 'image',
        src: '/images/store/flags/flag_icons-1.avif',
        width: 1006,
        height: 1174,
        alt: 'Flag Icons preview — first part of the 112-icon set',
      },
      {
        type: 'image',
        src: '/images/store/flags/flag_icons-2.avif',
        width: 1006,
        height: 1174,
        alt: 'Flag Icons preview — second part of the 112-icon set',
      },
      {
        type: 'image',
        src: '/images/store/flags/flag_icons-3.avif',
        width: 1006,
        height: 1174,
        alt: 'Flag Icons preview — final part of the 112-icon set',
      },
    ],
    schema: {
      sku: 'FLAG-ICONS-112',
      category: 'Icons and animations',
      productType: 'digital',
      minPrice: '0',
      additionalProperty: [
        { name: 'Icons included', value: '112' },
        { name: 'Animated flags', value: '15' },
        { name: 'Formats', value: 'EPS, Lottie (.lottie), JSON, GIF' },
        { name: 'Grid', value: 'Designed on a 4px grid' },
        { name: 'Licence', value: 'Personal and commercial use allowed' },
      ],
      images: [
        '/images/store/flags/flags-all.gif',
        '/images/store/flags/flag_icons-1.avif',
        '/images/store/flags/flag_icons-2.avif',
        '/images/store/flags/flag_icons-3.avif',
      ],
    },
  },

  '314blok-font': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/314blok/314blok-1.avif',
        width: 1007,
        height: 1175,
        alt: '314 blok display typeface specimen — 314 BLOK / 314 БЛОК wordmark on tiles',
      },
      {
        type: 'image',
        src: '/images/store/314blok/314blok-2.avif',
        width: 1007,
        height: 1175,
        alt: '314 blok display typeface specimen — МРЪШЛЯК set in tiles on a printed t-shirt',
      },
      {
        type: 'image',
        src: '/images/store/314blok/314blok-3.avif',
        width: 1007,
        height: 1175,
        alt: '314 blok display typeface specimen — uppercase and lowercase A',
      },
      {
        type: 'image',
        src: '/images/store/314blok/314blok-4.avif',
        width: 1007,
        height: 1175,
        alt: '314 blok display typeface specimen — Latin uppercase alphabet in regular and stylistic alternate styles',
      },
      {
        type: 'image',
        src: '/images/store/314blok/314blok-5.avif',
        width: 1007,
        height: 1175,
        alt: '314 blok display typeface specimen — Cyrillic uppercase alphabet in regular and stylistic alternate styles',
      },
      {
        type: 'image',
        src: '/images/store/314blok/314blok-6.avif',
        width: 1007,
        height: 1175,
        alt: '314 blok display typeface specimen — numbers, symbols and currency',
      },
      {
        type: 'image',
        src: '/images/store/314blok/314blok-7.avif',
        width: 1007,
        height: 1175,
        alt: '314 blok display typeface specimen — numbers, symbols and currency in the stylistic alternative style',
      },
      {
        type: 'image',
        src: '/images/store/314blok/314blok-8.avif',
        width: 1007,
        height: 1175,
        alt: '314 blok display typeface specimen — SYSTEM ALERT! set in tiles',
      },
    ],
    schema: {
      sku: '314BLOK-FONT',
      category: 'Fonts',
      productType: 'digital',
      additionalProperty: [
        { name: 'Styles', value: '1' },
        { name: 'Glyphs', value: '522' },
        { name: 'Language support', value: 'Latin and Cyrillic' },
        { name: 'OpenType features', value: 'ss01, locl, kern, aalt' },
        { name: 'Released', value: '2026' },
      ],
      images: [
        '/images/store/314blok/314blok-1.avif',
        '/images/store/314blok/314blok-2.avif',
        '/images/store/314blok/314blok-3.avif',
        '/images/store/314blok/314blok-4.avif',
        '/images/store/314blok/314blok-5.avif',
        '/images/store/314blok/314blok-6.avif',
        '/images/store/314blok/314blok-7.avif',
        '/images/store/314blok/314blok-8.avif',
      ],
    },
  },

  '314bits-font': {
    gallery: [
      {
        type: 'image',
        src: '/images/store/314bits/314bits_2.avif',
        width: 1006,
        height: 1174,
        alt: '314 bits display typeface specimen — capital letter A in the regular style',
      },
      {
        type: 'image',
        src: '/images/store/314bits/314bits_3.avif',
        width: 1006,
        height: 1174,
        alt: '314 bits display typeface specimen — upper and lower case in the regular style',
      },
      {
        type: 'image',
        src: '/images/store/314bits/314bits_4.avif',
        width: 1006,
        height: 1174,
        alt: '314 bits display typeface specimen — capital letter A in the striked style',
      },
      {
        type: 'image',
        src: '/images/store/314bits/314bits_5.avif',
        width: 1006,
        height: 1174,
        alt: '314 bits display typeface specimen — upper and lower case in the striked style',
      },
      {
        type: 'image',
        src: '/images/store/314bits/314bits_6.avif',
        width: 1006,
        height: 1174,
        alt: '314 bits display typeface specimen — capital letter A in the hand style',
      },
      {
        type: 'image',
        src: '/images/store/314bits/314bits_7.avif',
        width: 1006,
        height: 1174,
        alt: '314 bits display typeface specimen — upper and lower case in the hand style',
      },
    ],
    schema: {
      sku: '314BITS-FONT',
      category: 'Fonts',
      productType: 'digital',
      additionalProperty: [
        { name: 'Styles', value: '3' },
        { name: 'Glyphs per style', value: '575' },
        { name: 'OpenType features', value: 'aalt, kern, locl, ordn, salt, ss01, subs, sups' },
        { name: 'Language support', value: '100+ languages across the Latin and Cyrillic scripts' },
        { name: 'Released', value: 'Started 2009, completed 2024' },
      ],
      // 4 purchasable options (3 single styles + bundle) → AggregateOffer
      // €10–€20 instead of a single anonymous price.
      offers: [
        { name: 'Regular', price: 10 },
        { name: 'Striked', price: 10 },
        { name: 'Hand', price: 10 },
        { name: 'All 3 styles (bundle)', price: 20 },
      ],
      images: [
        '/images/store/314bits/314bits_2.avif',
        '/images/store/314bits/314bits_3.avif',
        '/images/store/314bits/314bits_4.avif',
        '/images/store/314bits/314bits_5.avif',
        '/images/store/314bits/314bits_6.avif',
        '/images/store/314bits/314bits_7.avif',
      ],
    },
  },
};

/**
 * "Starting at" price for a product sold in multiple sizes/dimensions, e.g.
 * "€30+" — the same notation the store already uses for pay-what-you-want
 * ("€0+"). Returns null when the product has no `offers` or every option costs
 * the same, so callers fall back to the single card price.
 */
export function priceFrom(slug: string): string | null {
  const prices = productPages[slug]?.schema.offers?.map((offer) => offer.price);
  if (!prices || prices.length < 2) return null;
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  return min === max ? null : `€${min}+`;
}

export function getProductPage(slug: string): ProductPage {
  const page = productPages[slug];
  if (!page) throw new Error(`No product page data for slug "${slug}"`);
  return page;
}
