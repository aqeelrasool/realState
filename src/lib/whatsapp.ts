import { siteConfig } from "@/config/site";
import { InventoryItem, ProjectItem } from "./types";

export function formatPrice(price: number, listingType?: "sale" | "rent"): string {
  const formatted = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(price);
  const suffix = listingType === "rent" ? "/mo" : "";
  return `${siteConfig.currency} ${formatted}${suffix}`;
}

export function buildInventoryWhatsAppMessage(
  item: InventoryItem,
  pageUrl?: string
): string {
  const typeLabel = item.listing_type === "rent" ? "For Rent" : "For Sale";
  const lines = [
    `*${item.title}*`,
    `Type: ${typeLabel}`,
    `Price: ${formatPrice(item.price, item.listing_type)}`,
    `Area: ${item.area}`,
    item.location ? `Location: ${item.location}` : "",
    item.description ? `\n${item.description}` : "",
    pageUrl ? `\nView: ${pageUrl}` : "",
    `\nShared via ${siteConfig.dealerName}`,
  ].filter(Boolean);

  return lines.join("\n");
}

export function getWhatsAppShareUrl(message: string): string {
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

export function getDealerWhatsAppUrl(message: string): string {
  const num = siteConfig.whatsappNumber.replace(/[^0-9]/g, "");
  return `https://wa.me/${num}?text=${encodeURIComponent(message)}`;
}

export function buildProjectWhatsAppMessage(
  project: ProjectItem,
  pageUrl?: string
): string {
  const lines = [
    `*${project.name}* (${project.status})`,
    `Location: ${project.location}`,
    `Price Range: ${siteConfig.currency} ${project.price_range}`,
    `Area Range: ${project.area_range}`,
    project.description ? `\n${project.description}` : "",
    pageUrl ? `\nDetails: ${pageUrl}` : "",
    `\nShared via ${siteConfig.dealerName}`,
  ].filter(Boolean);

  return lines.join("\n");
}
