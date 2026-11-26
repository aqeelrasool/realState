"use client";

import { useState } from "react";
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  MapPin,
  Maximize2,
  MessageCircle,
  Share2,
} from "lucide-react";
import Link from "next/link";
import { InventoryItem } from "@/lib/types";
import {
  buildInventoryWhatsAppMessage,
  formatPrice,
  getDealerWhatsAppUrl,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp";

export function InventoryCard({ item }: { item: InventoryItem }) {
  const [copied, setCopied] = useState(false);

  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/inventory/${item.id}`
      : `/inventory/${item.id}`;

  const waMessage = buildInventoryWhatsAppMessage(item, shareUrl);
  const waShareHref = getWhatsAppShareUrl(waMessage);
  const waInquireHref = getDealerWhatsAppUrl(
    `Hi, I'm interested in "${item.title}" (${formatPrice(item.price, item.listing_type)}, ${item.area}).`
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored
    }
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs transition hover:border-stone-300 hover:shadow-md">
      {/* Image */}
      <Link
        href={`/inventory/${item.id}`}
        className="relative aspect-[16/10] w-full overflow-hidden bg-stone-100 block"
      >
        {item.image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.image_url}
            alt={item.title}
            loading="lazy"
            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-stone-100 to-stone-200 text-stone-400">
            <Building2 className="h-10 w-10 stroke-[1.5]" />
            <span className="mt-1.5 text-xs font-medium">{item.area}</span>
          </div>
        )}

        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide shadow-xs ${
            item.listing_type === "rent"
              ? "bg-amber-50 text-amber-800 border border-amber-200/70"
              : "bg-teal-50 text-teal-800 border border-teal-200/70"
          }`}
        >
          {item.listing_type === "rent" ? "For Rent" : "For Sale"}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-lg font-bold tracking-tight text-slate-900">
            {formatPrice(item.price, item.listing_type)}
          </p>
          <span className="inline-flex items-center gap-1 rounded-md bg-stone-100 px-2 py-0.5 text-xs font-medium text-slate-700">
            <Maximize2 className="h-3 w-3 text-slate-400" />
            {item.area}
          </span>
        </div>

        <Link
          href={`/inventory/${item.id}`}
          className="mt-2 text-base font-semibold text-slate-900 line-clamp-1 hover:text-teal-700 transition-colors"
        >
          {item.title}
        </Link>

        {item.location && (
          <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate">{item.location}</span>
          </p>
        )}

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 line-clamp-2">
          {item.description || "Contact us for full details and site visit."}
        </p>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-2 pt-4">
          <a
            href={waShareHref}
            target="_blank"
            rel="noopener noreferrer"
            title="One-click share with WhatsApp contacts"
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-emerald-700"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share
          </a>

          <Link
            href={`/inventory/${item.id}`}
            title="View full details"
            className="inline-flex items-center justify-center rounded-xl border border-stone-200 bg-white p-2 text-slate-700 transition hover:bg-stone-50"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>

          <button
            type="button"
            onClick={handleCopy}
            title="Copy details"
            className="inline-flex items-center justify-center rounded-xl border border-stone-200 bg-white p-2 text-slate-600 transition hover:bg-stone-50"
          >
            {copied ? (
              <Check className="h-4 w-4 text-emerald-600" />
            ) : (
              <Copy className="h-4 w-4" />
            )}
          </button>

          <a
            href={waInquireHref}
            target="_blank"
            rel="noopener noreferrer"
            title="Inquire with dealer"
            className="inline-flex items-center justify-center rounded-xl border border-stone-200 bg-white p-2 text-slate-700 transition hover:bg-stone-50"
          >
            <MessageCircle className="h-4 w-4" />
          </a>
        </div>
      </div>
    </article>
  );
}
