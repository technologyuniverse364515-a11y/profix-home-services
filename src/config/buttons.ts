// Single source of truth for ALL CTA buttons.
// Change values here to rebrand the site for a new client.
export const buttons = {
  callNow: {
    text: "Call Now — 24/7 Service",
    link: "tel:+18005551234",
    ariaLabel: "Call ProFix Home Services now, 24/7 emergency line",
  },
  callNowShort: {
    text: "Call (800) 555-1234",
    link: "tel:+18005551234",
    ariaLabel: "Call (800) 555-1234",
  },
  requestQuote: {
    text: "Request a Free Quote",
    link: "#contact",
  },
  viewServices: {
    text: "View Our Services",
    link: "#services",
  },
  emergency: {
    text: "Emergency? Tap to Call",
    link: "tel:+18005551234",
    ariaLabel: "Emergency call",
  },
} as const;

export type Buttons = typeof buttons;
