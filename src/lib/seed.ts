import { InventoryItem, ProjectItem } from "./types";

export const SEED_INVENTORY: InventoryItem[] = [
  {
    id: "inv-1",
    title: "Modern 10 Marla Designer House",
    listing_type: "sale",
    price: 42500000,
    area: "10 Marla",
    location: "DHA Phase 6",
    description:
      "Brand new 4-bedroom contemporary residence with double-height lobby, imported kitchen fittings, and terrace lounge.",
    image_url:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=80",
    featured: true,
    created_at: "2026-11-20T10:00:00.000Z",
  },
  {
    id: "inv-2",
    title: "3 Bed Luxury Apartment",
    listing_type: "rent",
    price: 165000,
    area: "1,850 sq ft",
    location: "Gulberg III",
    description:
      "Semi-furnished high-floor apartment with panoramic city views, 24/7 backup power, and dedicated underground parking.",
    image_url:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    featured: true,
    created_at: "2026-11-21T10:00:00.000Z",
  },
  {
    id: "inv-3",
    title: "Corner Commercial Plot",
    listing_type: "sale",
    price: 68000000,
    area: "8 Marla",
    location: "Main Boulevard, Bahria Town",
    description:
      "Prime corner commercial plot ideal for flagship retail, clinic, or corporate office with high footfall.",
    image_url:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=900&q=80",
    featured: false,
    created_at: "2026-11-22T10:00:00.000Z",
  },
  {
    id: "inv-4",
    title: "Minimalist Studio Loft",
    listing_type: "rent",
    price: 75000,
    area: "720 sq ft",
    location: "Atrium Hill Residences",
    description:
      "Bright open-plan studio ideal for young professionals, walking distance from cafes and transit.",
    image_url:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=80",
    featured: true,
    created_at: "2026-11-23T10:00:00.000Z",
  },
  {
    id: "inv-5",
    title: "1 Kanal Park-Facing Plot",
    listing_type: "sale",
    price: 55000000,
    area: "1 Kanal",
    location: "DHA Phase 8",
    description:
      "Level residential plot directly facing central landscaped park, possession ready for immediate construction.",
    image_url: "",
    featured: false,
    created_at: "2026-11-24T10:00:00.000Z",
  },
];

export const SEED_PROJECTS: ProjectItem[] = [
  {
    id: "proj-1",
    name: "Atrium Hill",
    slug: "atrium-hill",
    status: "Selling Now",
    location: "Hillside Boulevard, Sector C",
    price_range: "1.8 Cr – 4.5 Cr",
    area_range: "1,100 – 2,800 sq ft",
    description:
      "Atrium Hill is our flagship mixed-use residential development offering sunlit terraced apartments, sky gardens, and a 3-year flexible payment plan.",
    highlights: [
      "3-Year Easy Installment Plan",
      "Rooftop Sky Lounge & Gym",
      "24/7 Gated Security & CCTV",
      "LDA / CDA Approved",
    ],
    image_url:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=80",
    created_at: "2026-11-18T10:00:00.000Z",
  },
  {
    id: "proj-2",
    name: "The Courtyard Villas",
    slug: "the-courtyard-villas",
    status: "Upcoming",
    location: "Greenbelt Avenue, Phase 2",
    price_range: "3.2 Cr – 5.8 Cr",
    area_range: "10 Marla – 1 Kanal",
    description:
      "Limited collection of 24 private courtyard villas designed around natural light, sustainable cooling, and quiet tree-lined streets.",
    highlights: [
      "Private Landscaped Courtyards",
      "Solar-Ready Smart Homes",
      "Underground Utilities",
    ],
    image_url:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=80",
    created_at: "2026-11-19T10:00:00.000Z",
  },
];
