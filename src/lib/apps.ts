/**
 * Application portfolio (Phase 3J-AU). One entry per real NK Digital Works
 * application; /apps, the About page and each product page read from here, so
 * adding an application means adding one entry (and, if it needs one, its own
 * page under src/app/apps/<slug>/).
 *
 * Content rules:
 * - Only verified facts. No invented features, availability, ratings, store
 *   links or dates. `stores` stays empty until an app is actually published.
 * - Product descriptions reflect the current local projects; release availability is not implied.
 * - Legal pages are per application and optional; nothing here is global.
 */


export type AppStatus = "private-development" | "in-development" | "launching-soon" | "available";

export type AppArtwork = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type AppEntry = {
  slug: string;
  name: string;
  /** One or two sentences, factual. */
  summary: string;
  /** Omitted where an app's disclosure rules forbid naming a category. */
  category?: string;
  status: AppStatus;
  statusLabel: string;
  /** The application's own page on this site (existing URLs are preserved). */
  href: string;
  artwork: AppArtwork;
  /** Optional complete branding image for portfolio cards. */
  cardArtwork?: AppArtwork;
  /** Promotional concept artwork, separate from approved logos and screenshots. */
  promotionalArtwork?: AppArtwork;
  /** Store links: empty until the app is actually published. */
  stores: { label: string; href: string }[];
};

export const apps: AppEntry[] = [
 { slug: "fitzo", name: "Fitzo", category: "SaaS · Fitness management", summary: "Gym and fitness centre management for independent clubs and multi-branch operators. Memberships, bookings, billing and team workflows in one developing platform.", status: "in-development", statusLabel: "In development · Sneak peek", href: "/apps/fitzo", artwork: { src: "/apps/fitzo/fitzo-mark.svg", width: 180, height: 180, alt: "Fitzo gold emblem" }, stores: [] },
 { slug: "lumitale", name: "LumiTale", category: "Family · Bedtime stories", summary: "Parent-led bedtime storytelling for ages 3–9, with illustrated stories, child profiles and a growing reading and listening experience.", status: "launching-soon", statusLabel: "Launching soon · Sneak peek", href: "/apps/lumitale", artwork: { src: "/brand/products/lumitale-approved-storybook.png", width: 1024, height: 1536, alt: "Approved LumiTale purple and gold storybook artwork" }, stores: [] },
 { slug: "noorlife", name: "NoorLife", category: "Muslim lifestyle", summary: "A Muslim lifestyle app bringing faith, family, wellbeing and purpose together, with thoughtful guidance for everyday life.", status: "in-development", statusLabel: "In development · Sneak peek", href: "/apps/noorlife", artwork: { src: "/brand/products/noorlife-rosette.png", width: 400, height: 400, alt: "Jade and gold Islamic rosette used in the NoorLife splash identity" }, stores: [] },
];
export function appBySlug(slug: string): AppEntry {
 const app = apps.find(entry => entry.slug === slug);
 if (!app) throw new Error(`Unknown application: ${slug}`);
 return app;
}
