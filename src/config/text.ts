// Single source of truth for ALL text content.
// Edit here to rebrand the site for a new client.
export const text = {
  business: {
    name: "ProFix Home Services",
    tagline: "Plumbing • Electrical • HVAC",
    phoneDisplay: "(800) 555-1234",
    email: "dispatch@profixhome.com",
    address: "1420 Main Street, Dallas, TX 75201",
    hours: "Open 24 hours • 7 days a week",
    yearsInBusiness: "20+",
    techniciansCount: "45+",
    jobsCompleted: "12,000+",
    rating: "4.9/5 from 1,800+ reviews",
  },

  nav: {
    services: "Services",
    about: "About",
    areas: "Service Areas",
    contact: "Contact",
  },

  hero: {
    badge: "🚨 24/7 Emergency Service",
    title: "Fast & Reliable Home Repair — Day or Night",
    subtitle:
      "Licensed plumbers, electricians and HVAC techs at your door in 60 minutes or less. No overtime fees. Up-front pricing.",
    bullets: [
      "On-site in 60 minutes or less",
      "Upfront, flat-rate pricing",
      "Licensed, bonded & insured",
    ],
    phoneLabel: "Call us now:",
  },

  services: {
    title: "Our Home Repair Services",
    subtitle:
      "From burst pipes to broken AC units — one trusted team for every emergency.",
    items: [
      {
        id: "plumbing",
        icon: "💧",
        title: "Emergency Plumbing",
        description:
          "Burst pipes, clogged drains, water heater repair, leak detection and more. Available 24/7 with same-day service.",
        features: ["Leak Repair", "Drain Cleaning", "Water Heaters", "Pipe Replacement"],
      },
      {
        id: "electrical",
        icon: "⚡",
        title: "Electrical Repairs",
        description:
          "Power outages, faulty wiring, panel upgrades and lighting installs. Safe, code-compliant work by master electricians.",
        features: ["Panel Upgrades", "Wiring Repair", "Outlets & Switches", "Lighting Install"],
      },
      {
        id: "hvac",
        icon: "❄️",
        title: "AC & Heating",
        description:
          "AC not cooling? Furnace down? We repair, service and install all major HVAC brands — fast, affordable and reliable.",
        features: ["AC Repair", "Furnace Repair", "Tune-Ups", "New Installs"],
      },
      {
        id: "drain",
        icon: "🚿",
        title: "Drain & Sewer",
        description:
          "Hydro-jetting, camera inspection and trenchless sewer repair to clear the toughest blockages without tearing up your yard.",
        features: ["Hydro Jetting", "Camera Inspection", "Sewer Repair", "Sump Pumps"],
      },
      {
        id: "water-heater",
        icon: "🔥",
        title: "Water Heater Service",
        description:
          "Tank, tankless and hybrid water heater repair and installation — most jobs done same day with a 10-year warranty.",
        features: ["Tankless Install", "Repair", "Replacement", "Maintenance"],
      },
      {
        id: "thermostat",
        icon: "🌡️",
        title: "Smart Thermostats",
        description:
          "Save up to 23% on energy bills with professional Nest, Ecobee and Honeywell smart thermostat installation.",
        features: ["Nest", "Ecobee", "Honeywell", "Wiring Setup"],
      },
    ],
  },

  about: {
    title: "Why Homeowners Choose Us",
    subtitle: "Trusted by thousands of families across the country since 2004.",
    body: "ProFix Home Services has been the go-to home repair team for plumbing, electrical and HVAC emergencies for over 20 years. Every technician is background-checked, drug-tested, and continuously trained on the latest code requirements. We show up on time, in uniform, and never leave a mess behind. If you're not 100% satisfied, we make it right — guaranteed.",
    stats: [
      { value: "20+", label: "Years in Business" },
      { value: "45+", label: "Certified Technicians" },
      { value: "12,000+", label: "Jobs Completed" },
      { value: "4.9★", label: "Customer Rating" },
    ],
    trustBadges: [
      "Licensed & Insured",
      "Background-Checked Techs",
      "Upfront Pricing",
      "100% Satisfaction Guarantee",
      "BBB Accredited A+",
      "Same-Day Service",
    ],
  },

  areas: {
    title: "Areas We Serve",
    subtitle:
      "Family-owned and locally operated. We dispatch from neighborhood hubs across the metro for the fastest response times.",
    cities: [
      "Dallas, TX",
      "Plano, TX",
      "Arlington, TX",
      "Fort Worth, TX",
      "Irving, TX",
      "Garland, TX",
      "Frisco, TX",
      "McKinney, TX",
      "Richardson, TX",
      "Mesquite, TX",
      "Carrollton, TX",
      "Grand Prairie, TX",
    ],
    note: "Don't see your city? Call us — we likely cover your area too.",
  },

  contact: {
    title: "Get Help Now",
    subtitle:
      "Call for fastest service, or request a free quote and we'll ring you back within 5 minutes.",
    formTitle: "Request a Callback",
    formNameLabel: "Your Name",
    formNamePlaceholder: "John Smith",
    formPhoneLabel: "Phone Number",
    formPhonePlaceholder: "(555) 123-4567",
    formServiceLabel: "Service Needed",
    formMessageLabel: "Briefly describe the issue (optional)",
    formMessagePlaceholder: "AC stopped cooling this morning…",
    formSubmit: "Request My Callback",
    orDivider: "— or call us directly —",
  },

  footer: {
    tagline: "Your trusted neighborhood home repair team — available 24/7.",
    rights: "All rights reserved.",
    licenseNote: "TX License #M-39847 • Bonded & Insured",
  },
} as const;

export type SiteText = typeof text;
