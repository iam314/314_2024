// Content for /links/ — the link-in-bio page used from Instagram, TikTok,
// email signatures and anywhere else that wants one tap to the shop.
//
// Product rows are NOT written here. They are pulled from products.ts so name,
// type, price, thumbnail and href cannot drift out of sync with the store.
import { products, type Product } from './products';

/** How many product rows to show when no hand-picked list is set. */
export const FEATURED_COUNT = 3;

/**
 * Optional hand-picked product slugs, in display order.
 *
 * Leave this empty to feature the top FEATURED_COUNT visible store products —
 * i.e. reordering products.ts reorders this page for free. Fill it in only when
 * the bio needs a different crop than the store listing (a launch, a sale).
 *
 * A slug that does not exist fails the build rather than shipping a dead link.
 */
export const featuredSlugs: string[] = [];

/**
 * The doors below the products. Deliberately short: this page is a signpost,
 * not a second site. Every extra row lowers the chance of a tap.
 */
export interface LinkRow {
  label: string;
  href: string;
  /** Opens in a new tab, with rel="noopener noreferrer". */
  external?: boolean;
}

export const rows: LinkRow[] = [
  { label: 'Store', href: '/store/' },
  { label: 'Newsletter', href: '/newsletter/' },
  // Links to the contact page rather than a `mailto:` or a copy-to-clipboard
  // button: a mailto hands the visitor off to their mail app (on a phone, out of
  // the browser mid-tap) and clipboard access cannot be relied on inside in-app
  // browsers. The contact page is also the one place that can collect everything
  // else they might want.
  { label: 'Contact', href: '/contact/' },
];

/** Resolve the product rows, validating any hand-picked slugs. */
export function featuredProducts(): Product[] {
  if (featuredSlugs.length === 0) {
    return products.filter((p) => !p.hidden).slice(0, FEATURED_COUNT);
  }

  return featuredSlugs.map((slug) => {
    const product = products.find((p) => p.slug === slug);
    if (!product) {
      throw new Error(
        `[links] Unknown product slug "${slug}" in featuredSlugs. ` +
          `Known slugs: ${products.map((p) => p.slug).join(', ')}`,
      );
    }
    return product;
  });
}