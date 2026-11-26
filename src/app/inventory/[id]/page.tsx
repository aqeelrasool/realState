import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  Copy,
  MapPin,
  Maximize2,
  MessageCircle,
  Share2,
  Tag,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { fetchInventory, fetchInventoryById } from "@/lib/data";
import {
  buildInventoryWhatsAppMessage,
  formatPrice,
  getDealerWhatsAppUrl,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp";
import { InventoryCard } from "@/components/InventoryCard";
import { CopyButton } from "@/components/CopyButton";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const item = await fetchInventoryById(id);
  if (!item) return { title: "Property Not Found" };
  return {
    title: item.title,
    description: item.description || `${item.area} property ${item.listing_type === "rent" ? "for rent" : "for sale"} at ${formatPrice(item.price, item.listing_type)}.`,
  };
}

export default async function InventoryDetailPage({ params }: Props) {
  const { id } = await params;
  const [item, { items: allInventory }] = await Promise.all([
    fetchInventoryById(id),
    fetchInventory(),
  ]);

  if (!item) notFound();

  const pageUrl = `${process.env.NEXT_PUBLIC_SITE_URL || ""}/inventory/${item.id}`;
  const waMessage = buildInventoryWhatsAppMessage(item, pageUrl);
  const waShareHref = getWhatsAppShareUrl(waMessage);
  const waInquireHref = getDealerWhatsAppUrl(
    `Hi, I'm interested in "${item.title}" (${formatPrice(item.price, item.listing_type)}, ${item.area}). Please share more details.`
  );

  const related = allInventory
    .filter((i) => i.id !== item.id && i.listing_type === item.listing_type)
    .slice(0, 3);

  const isRent = item.listing_type === "rent";
  const dateStr = new Date(item.created_at).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-[#fafaf9] pb-24 md:pb-8">

      {/* Back breadcrumb */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900 transition">Home</Link>
          <span>/</span>
          <Link href="/inventory" className="hover:text-slate-900 transition">Inventory</Link>
          <span>/</span>
          <span className="text-slate-800 font-medium line-clamp-1 max-w-xs">{item.title}</span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">

        {/* Back button */}
        <Link
          href="/inventory"
          className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-stone-50 transition mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Inventory
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* ── LEFT COLUMN ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Hero Image */}
            <div className="relative overflow-hidden rounded-2xl bg-stone-100 aspect-[16/9] shadow-sm">
              {item.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={item.image_url}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-stone-100 to-slate-200 text-teal-600">
                  <Building2 className="h-20 w-20 stroke-[1] opacity-40" />
                  <span className="mt-3 text-sm font-medium text-slate-500">{item.area}</span>
                </div>
              )}

              {/* Type Badge */}
              <span
                className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm ${
                  isRent
                    ? "bg-amber-100 text-amber-800 border border-amber-200"
                    : "bg-teal-100 text-teal-800 border border-teal-200"
                }`}
              >
                {isRent ? "For Rent" : "For Sale"}
              </span>
            </div>

            {/* Title + meta row */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                {item.title}
              </h1>

              <div className="mt-3 flex flex-wrap gap-3">
                {item.location && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
                    <MapPin className="h-3.5 w-3.5 text-teal-600" />
                    {item.location}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
                  <Maximize2 className="h-3.5 w-3.5 text-blue-600" />
                  {item.area}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
                  <Tag className="h-3.5 w-3.5 text-purple-600" />
                  {isRent ? "Rental" : "Sale"}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  Listed {dateStr}
                </span>
              </div>
            </div>

            {/* Description card */}
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-teal-600" />
                Property Details
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                {item.description || "Contact us for full details and to arrange a site visit."}
              </p>
            </div>

            {/* Key Facts grid */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { label: "Listing Type", value: isRent ? "For Rent" : "For Sale", color: "bg-amber-50 border-amber-100 text-amber-900" },
                { label: "Size / Area", value: item.area, color: "bg-blue-50 border-blue-100 text-blue-900" },
                { label: item.listing_type === "rent" ? "Monthly Rent" : "Sale Price", value: formatPrice(item.price, item.listing_type), color: "bg-teal-50 border-teal-100 text-teal-900" },
                ...(item.location ? [{ label: "Location", value: item.location, color: "bg-purple-50 border-purple-100 text-purple-900" }] : []),
              ].map((fact) => (
                <div
                  key={fact.label}
                  className={`rounded-xl border p-4 ${fact.color}`}
                >
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-1">
                    {fact.label}
                  </p>
                  <p className="text-sm font-bold">{fact.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT COLUMN – Sticky action panel ── */}
          <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">

            {/* Price Card */}
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                {isRent ? "Monthly Rent" : "Sale Price"}
              </p>
              <p className="text-3xl font-black text-slate-900">
                {formatPrice(item.price, item.listing_type)}
              </p>
              {item.area && (
                <p className="mt-1 text-sm text-slate-500">{item.area}</p>
              )}

              <div className="mt-5 flex flex-col gap-2.5">
                {/* Primary: Inquire via WhatsApp */}
                <a
                  href={waInquireHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:scale-[1.02] hover:shadow-md active:scale-100"
                >
                  <MessageCircle className="h-4 w-4" />
                  Inquire on WhatsApp
                </a>

                {/* Share */}
                <a
                  href={waShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <Share2 className="h-4 w-4" />
                  Share on WhatsApp
                </a>

                {/* Copy link */}
                <CopyButton text={waMessage} />
              </div>
            </div>

            {/* Dealer Contact Card */}
            <div className="rounded-2xl border border-stone-200 bg-gradient-to-br from-slate-900 to-teal-950 p-5 text-white shadow-sm">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="flex h-10 w-10 items-center justify-center rounded-xl"
                  style={{ backgroundColor: siteConfig.accentColor }}
                >
                  <Building2 className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold">{siteConfig.dealerName}</p>
                  <p className="text-xs text-white/60">{siteConfig.tagline}</p>
                </div>
              </div>
              <div className="space-y-1.5 text-xs text-white/70">
                <p>📞 {siteConfig.phone}</p>
                <p>✉️ {siteConfig.email}</p>
                <p>📍 {siteConfig.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related listings */}
        {related.length > 0 && (
          <section className="mt-14">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">
                Similar Properties
              </h2>
              <Link
                href="/inventory"
                className="text-sm font-medium text-teal-700 hover:text-teal-800"
              >
                View All →
              </Link>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((rel) => (
                <InventoryCard key={rel.id} item={rel} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
