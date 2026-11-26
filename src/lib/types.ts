export type ListingType = "sale" | "rent";

export interface InventoryItem {
  id: string;
  title: string;
  listing_type: ListingType;
  price: number;
  area: string;
  location: string;
  description: string;
  image_url?: string;
  featured?: boolean;
  created_at: string;
}

export type ProjectStatus = "Selling Now" | "Upcoming" | "Sold Out";

export interface ProjectItem {
  id: string;
  name: string;
  slug: string;
  status: ProjectStatus;
  location: string;
  price_range: string;
  area_range: string;
  description: string;
  highlights: string[];
  image_url?: string;
  created_at: string;
}
