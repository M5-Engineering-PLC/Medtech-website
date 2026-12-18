// Design options the owner chooses between at final review.
// The first value of each key is the default: it renders with no attribute set.
// Any other value is styled under html[data-v-<key>="<value>"].
// Delete a key, and the losing markup and CSS, once the owner picks.
export const reviewVariants = {
  "studio-photos": ["step", "marquee"],
  events: ["spread", "drop"],
  "hero-texture": ["first", "second"],
  values: ["hover", "click"],
  "theme-pour": ["circle", "curtain"],
} as const satisfies Record<string, readonly [string, ...string[]]>;

export type ReviewVariantKey = keyof typeof reviewVariants;

export const reviewVariantsEnabled = process.env.NEXT_PUBLIC_REVIEW_VARIANTS === "1";
