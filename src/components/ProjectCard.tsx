"use client";

import { Building2, CheckCircle2, ExternalLink, MapPin, Maximize2, MessageCircle, Share2 } from "lucide-react";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { ProjectItem } from "@/lib/types";
import {
  buildProjectWhatsAppMessage,
  getDealerWhatsAppUrl,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp";

export function ProjectCard({ project }: { project: ProjectItem }) {
  const shareUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/projects/${project.slug}`
      : `/projects/${project.slug}`;

  const waShareHref = getWhatsAppShareUrl(
    buildProjectWhatsAppMessage(project, shareUrl)
  );
  const waInquireHref = getDealerWhatsAppUrl(
    `Hello, I'm interested in the "${project.name}" project (${project.location}). Please share floor plans & payment details.`
  );

  const statusBadge =
    project.status === "Selling Now"
      ? "bg-emerald-50 text-emerald-800 border-emerald-200"
      : project.status === "Upcoming"
        ? "bg-amber-50 text-amber-800 border-amber-200"
        : "bg-stone-100 text-stone-600 border-stone-200";

  return (
    <article
      id={project.slug}
      className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-xs transition hover:shadow-md"
    >
      <div className="grid md:grid-cols-5">
        {/* Image */}
        <Link
          href={`/projects/${project.slug}`}
          className="relative aspect-[16/10] bg-stone-100 md:col-span-2 md:aspect-auto md:min-h-[260px] block overflow-hidden"
        >
          {project.image_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={project.image_url}
              alt={project.name}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 hover:scale-[1.03]"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-teal-50 to-stone-200 text-teal-700">
              <Building2 className="h-12 w-12 stroke-[1.5]" />
              <span className="mt-2 text-xs font-semibold uppercase tracking-wider">
                {project.name}
              </span>
            </div>
          )}

          <span
            className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-xs font-semibold ${statusBadge}`}
          >
            {project.status}
          </span>
        </Link>

        <div className="flex flex-col p-5 sm:p-6 md:col-span-3">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <Link href={`/projects/${project.slug}`}>
                <h3 className="text-xl font-bold tracking-tight text-slate-900 hover:text-teal-700 transition-colors">
                  {project.name}
                </h3>
              </Link>
              <p className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="h-4 w-4 text-slate-400" />
                {project.location}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <span className="block text-xs font-medium uppercase tracking-wider text-slate-400">
                Price Range
              </span>
              <span className="text-base font-bold text-slate-900">
                {siteConfig.currency} {project.price_range}
              </span>
            </div>
          </div>

          <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            <Maximize2 className="h-3.5 w-3.5 text-slate-400" />
            Unit Sizes: {project.area_range}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 line-clamp-2">
            {project.description}
          </p>

          {project.highlights?.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2">
              {project.highlights.slice(0, 3).map((h) => (
                <span
                  key={h}
                  className="inline-flex items-center gap-1 rounded-full bg-stone-50 px-2.5 py-1 text-xs text-slate-700 ring-1 ring-stone-200/70"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                  {h}
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto flex flex-wrap gap-2.5 pt-5">
            <a
              href={waInquireHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-95"
              style={{ backgroundColor: siteConfig.accentColor }}
            >
              <MessageCircle className="h-4 w-4" />
              Inquire Now
            </a>
            <a
              href={waShareHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              <Share2 className="h-4 w-4" />
              Share
            </a>
            <Link
              href={`/projects/${project.slug}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-stone-50"
            >
              <ExternalLink className="h-4 w-4" />
              View Details
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
