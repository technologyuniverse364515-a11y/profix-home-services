// All image URLs in one place. Swap to rebrand.
// Using high-quality, royalty-free images from Unsplash.
export const images = {
  hero: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80",
  // Service card images
  plumbing:
    "https://images.unsplash.com/photo-1607472586893-edb57bdc0e39?auto=format&fit=crop&w=800&q=80",
  electrical:
    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=80",
  hvac:
    "https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=800&q=80",
  drain:
    "https://images.unsplash.com/photo-1585704032915-c3400ca199e7?auto=format&fit=crop&w=800&q=80",
  waterHeater:
    "https://images.unsplash.com/photo-1585152968992-d2b9444408cc?auto=format&fit=crop&w=800&q=80",
  thermostat:
    "https://images.unsplash.com/photo-1567769541495-138a8ca74d63?auto=format&fit=crop&w=800&q=80",
  // About / team
  team:
    "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1200&q=80",
  // Trust / van
  van:
    "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&w=1200&q=80",
  // Logo (text-based fallback handled in component)
  logoMark: "",
} as const;

export type SiteImages = typeof images;
