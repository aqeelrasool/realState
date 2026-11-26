export interface SiteConfig {
  dealerName: string;
  shortName: string;
  tagline: string;
  description: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  currency: string;
  accentColor: string;
  heroHeadline: string;
  heroSubheadline: string;
  vision: string;
  visionPoints: string[];
  stats: { label: string; value: string }[];
}

export const siteConfig: SiteConfig = {
  dealerName: process.env.NEXT_PUBLIC_DEALER_NAME || "EstateFlow Realty",
  shortName: process.env.NEXT_PUBLIC_DEALER_SHORT_NAME || "EstateFlow",
  tagline:
    process.env.NEXT_PUBLIC_DEALER_TAGLINE ||
    "Curated Homes, Plots & Signature Projects",
  description:
    process.env.NEXT_PUBLIC_DEALER_DESCRIPTION ||
    "Discover verified residential and commercial properties for sale and rent, plus exclusive new developments.",
  phone: process.env.NEXT_PUBLIC_DEALER_PHONE || "+92 300 1234567",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "923001234567",
  email: process.env.NEXT_PUBLIC_DEALER_EMAIL || "hello@estateflow.com",
  address:
    process.env.NEXT_PUBLIC_DEALER_ADDRESS ||
    "Suite 12, Main Boulevard, Gulberg III",
  currency: process.env.NEXT_PUBLIC_CURRENCY || "PKR",
  accentColor: process.env.NEXT_PUBLIC_ACCENT_COLOR || "#0f766e",
  heroHeadline:
    process.env.NEXT_PUBLIC_HERO_HEADLINE ||
    "Find Your Dream Property",
  heroSubheadline:
    process.env.NEXT_PUBLIC_HERO_SUBHEADLINE ||
    "Verified properties for sale & rent across the city — from luxury apartments to prime commercial plots.",
  vision:
    process.env.NEXT_PUBLIC_DEALER_VISION ||
    "To redefine property discovery in Pakistan by making real estate transparent, accessible, and trustworthy for every family and investor — from first-time buyers to seasoned developers.",
  visionPoints: [
    "100% verified listings with full property details",
    "Dedicated dealer support for every stage of your journey",
    "Flagship projects designed for modern living",
    "Fair pricing with flexible payment plans",
  ],
  stats: [
    { label: "Happy Clients", value: "500+" },
    { label: "Properties Listed", value: "1,200+" },
    { label: "Years Experience", value: "10+" },
    { label: "Projects Delivered", value: "25+" },
  ],
};
