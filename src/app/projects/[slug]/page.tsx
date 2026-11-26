import { notFound } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Building2,
  Calendar,
  CheckCircle2,
  MapPin,
  Maximize2,
  MessageCircle,
  Share2,
  Tag,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { fetchProjectBySlug, fetchProjects } from "@/lib/data";
import {
  buildProjectWhatsAppMessage,
  getDealerWhatsAppUrl,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp";
import { ProjectCard } from "@/components/ProjectCard";

export const dynamic = "force-dynamic";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = await fetchProjectBySlug(slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.name,
    description: project.description || `${project.name} — ${project.status} in ${project.location}.`,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const [project, { items: allProjects }] = await Promise.all([
    fetchProjectBySlug(slug),
    fetchProjects(),
  ]);

  if (!project) notFound();

  const pageUrl = `${process.env.NEXT_PUBLIC_SITE_URL || ""}/projects/${project.slug}`;
  const waShareHref = getWhatsAppShareUrl(buildProjectWhatsAppMessage(project, pageUrl));
  const waInquireHref = getDealerWhatsAppUrl(
    `Hello ${siteConfig.dealerName}, I am interested in the *${project.name}* project (${project.location}). Please share floor plans, pricing, and payment plan details.`
  );

  const related = allProjects.filter((p) => p.id !== project.id).slice(0, 2);

  const statusStyle =
    project.status === "Selling Now"
      ? "bg-emerald-100 text-emerald-800 border-emerald-200"
      : project.status === "Upcoming"
        ? "bg-amber-100 text-amber-800 border-amber-200"
        : "bg-stone-100 text-stone-700 border-stone-200";

  const dateStr = new Date(project.created_at).toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-[#fafaf9] pb-24 md:pb-8">

      {/* Breadcrumb */}
      <div className="border-b border-stone-200 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-3 flex items-center gap-2 text-sm text-slate-500">
          <Link href="/" className="hover:text-slate-900 transition">Home</Link>
          <span>/</span>
          <Link href="/projects" className="hover:text-slate-900 transition">Projects</Link>
          <span>/</span>
          <span className="text-slate-800 font-medium">{project.name}</span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8">

        {/* Back */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 rounded-xl border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-stone-50 transition mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="grid gap-8 lg:grid-cols-3">

          {/* ── LEFT/MAIN COLUMN ── */}
          <div className="lg:col-span-2 space-y-6">

            {/* Hero Image */}
            <div className="relative overflow-hidden rounded-2xl bg-stone-100 aspect-[16/9] shadow-sm">
              {project.image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.image_url}
                  alt={project.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-teal-50 via-stone-100 to-slate-200">
                  <Building2 className="h-20 w-20 stroke-[1] text-teal-600 opacity-30" />
                  <span className="mt-3 text-sm font-semibold text-slate-500 uppercase tracking-wider">
                    {project.name}
                  </span>
                </div>
              )}

              {/* Status Badge */}
              <span
                className={`absolute left-4 top-4 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wide shadow-sm ${statusStyle}`}
              >
                {project.status}
              </span>
            </div>

            {/* Title + meta */}
            <div>
              <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                {project.name}
              </h1>

              <div className="mt-3 flex flex-wrap gap-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
                  <MapPin className="h-3.5 w-3.5 text-teal-600" />
                  {project.location}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
                  <Maximize2 className="h-3.5 w-3.5 text-blue-600" />
                  {project.area_range}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
                  <Tag className="h-3.5 w-3.5 text-purple-600" />
                  {siteConfig.currency} {project.price_range}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-stone-200 px-3 py-1 text-xs font-medium text-slate-700 shadow-xs">
                  <Calendar className="h-3.5 w-3.5 text-slate-400" />
                  Added {dateStr}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
              <h2 className="text-base font-bold text-slate-900 mb-3 flex items-center gap-2">
                <Building2 className="h-4 w-4 text-teal-600" />
                About {project.name}
              </h2>
              <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                {project.description || "Contact us for full project details, floor plans, and site visit."}
              </p>
            </div>

            {/* Key Facts */}
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {[
                { label: "Project Status", value: project.status, color: "bg-emerald-50 border-emerald-100 text-emerald-900" },
                { label: "Price Range", value: `${siteConfig.currency} ${project.price_range}`, color: "bg-teal-50 border-teal-100 text-teal-900" },
                { label: "Unit Sizes", value: project.area_range, color: "bg-blue-50 border-blue-100 text-blue-900" },
                { label: "Location", value: project.location, color: "bg-purple-50 border-purple-100 text-purple-900" },
              ].map((fact) => (
                <div key={fact.label} className={`rounded-xl border p-4 ${fact.color}`}>
                  <p className="text-xs font-semibold uppercase tracking-wider opacity-60 mb-1">{fact.label}</p>
                  <p className="text-sm font-bold">{fact.value}</p>
                </div>
              ))}
            </div>

            {/* Highlights */}
            {project.highlights?.length > 0 && (
              <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs">
                <h2 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                  <Award className="h-4 w-4 text-amber-500" />
                  Key Highlights
                </h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-emerald-500">
                        <CheckCircle2 className="h-3 w-3 text-white" />
                      </span>
                      <span className="text-sm text-slate-700">{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* ── RIGHT COLUMN – Action panel ── */}
          <div className="space-y-4 lg:sticky lg:top-20 lg:self-start">

            {/* Price + CTA card */}
            <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
                Starting Price
              </p>
              <p className="text-2xl font-black text-slate-900">
                {siteConfig.currency} {project.price_range}
              </p>
              <p className="mt-1 text-sm text-slate-500">{project.area_range}</p>
              <span className={`mt-3 inline-block rounded-full border px-3 py-1 text-xs font-bold ${statusStyle}`}>
                {project.status}
              </span>

              <div className="mt-5 flex flex-col gap-2.5">
                <a
                  href={waInquireHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:scale-[1.02] hover:shadow-md active:scale-100"
                >
                  <MessageCircle className="h-4 w-4" />
                  Inquire &amp; Get Floor Plans
                </a>
                <a
                  href={waShareHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
                >
                  <Share2 className="h-4 w-4" />
                  Share on WhatsApp
                </a>
              </div>
            </div>

            {/* Developer card */}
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
                  <p className="text-xs text-white/60">Exclusive Sales Partner</p>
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

        {/* Other Projects */}
        {related.length > 0 && (
          <section className="mt-14">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Other Projects</h2>
              <Link href="/projects" className="text-sm font-medium text-teal-700 hover:text-teal-800">
                View All →
              </Link>
            </div>
            <div className="space-y-5">
              {related.map((p) => (
                <ProjectCard key={p.id} project={p} />
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
}
