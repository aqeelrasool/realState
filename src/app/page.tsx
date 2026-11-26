import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  CheckCircle2,
  Eye,
  Layers,
  MapPin,
  MessageCircle,
  Search,
  Shield,
  Sparkles,
  TrendingUp,
  Users,
} from "lucide-react";
import { InventoryCard } from "@/components/InventoryCard";
import { ProjectCard } from "@/components/ProjectCard";
import { siteConfig } from "@/config/site";
import { fetchInventory, fetchProjects } from "@/lib/data";
import { getDealerWhatsAppUrl } from "@/lib/whatsapp";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [{ items: inventory }, { items: projects }] = await Promise.all([
    fetchInventory(),
    fetchProjects(),
  ]);

  const featuredInventory = inventory.slice(0, 3);
  const featuredProject = projects[0];

  return (
    <div className="overflow-x-hidden pb-20 md:pb-0">

      {/* ═══════════════════════════════════════════
          HERO — Animated gradient + floating shapes
          ═══════════════════════════════════════════ */}
      <section className="relative min-h-[85vh] overflow-hidden hero-gradient flex items-center">

        {/* Floating decorative blobs */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-teal-400/20 animate-blob blur-3xl pointer-events-none" />
        <div className="absolute top-1/2 -left-32 w-80 h-80 rounded-full bg-blue-400/15 animate-blob blur-3xl pointer-events-none" style={{ animationDelay: "3s" }} />
        <div className="absolute bottom-0 right-1/3 w-64 h-64 rounded-full bg-emerald-300/15 animate-blob blur-3xl pointer-events-none" style={{ animationDelay: "5s" }} />

        {/* Floating building icons */}
        <Building2
          className="absolute top-16 right-12 text-white/8 animate-float-slow pointer-events-none hidden lg:block"
          style={{ width: 160, height: 160 }}
        />
        <Building2
          className="absolute bottom-20 right-1/4 text-white/6 animate-float-medium pointer-events-none hidden lg:block"
          style={{ width: 90, height: 90 }}
        />
        <MapPin
          className="absolute top-1/3 right-1/3 text-white/5 animate-float-slow pointer-events-none hidden lg:block"
          style={{ width: 70, height: 70, animationDelay: "2s" }}
        />

        {/* Grid pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />

        {/* Hero Content */}
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 py-16 sm:py-24 w-full">
          <div className="max-w-3xl">

            {/* Badge */}
            <div className="animate-fade-up inline-flex items-center gap-2 rounded-full bg-white/15 glass-card px-4 py-2 mb-6">
              <Sparkles className="h-4 w-4 text-amber-300" />
              <span className="text-sm font-semibold text-white/90">
                {siteConfig.dealerName}
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-ring" />
            </div>

            {/* Headline */}
            <h1 className="animate-fade-up stagger-1 text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.05]">
              {siteConfig.heroHeadline}
              <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-teal-200 to-emerald-300 animate-gradient">
                With Confidence.
              </span>
            </h1>

            {/* Sub */}
            <p className="animate-fade-up stagger-2 mt-5 text-base sm:text-lg text-white/70 max-w-xl leading-relaxed">
              {siteConfig.heroSubheadline}
            </p>

            {/* Search bar */}
            <form
              action="/inventory"
              method="GET"
              className="animate-fade-up stagger-3 mt-8 flex flex-col sm:flex-row gap-2 glass-card rounded-2xl p-2"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/60" />
                <input
                  type="text"
                  name="q"
                  placeholder="Search area, plot, apartment, project..."
                  className="w-full rounded-xl bg-white/10 border border-white/20 py-3 pl-10 pr-3 text-sm text-white placeholder:text-white/50 outline-none focus:bg-white/15 focus:border-white/40 transition"
                />
              </div>
              <select
                name="type"
                defaultValue="all"
                className="rounded-xl bg-white/10 border border-white/20 px-3.5 py-3 text-sm font-medium text-white outline-none focus:bg-white/15 cursor-pointer"
              >
                <option value="all" className="text-slate-900">Buy &amp; Rent</option>
                <option value="sale" className="text-slate-900">For Sale</option>
                <option value="rent" className="text-slate-900">For Rent</option>
              </select>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:shadow-amber-400/30 hover:shadow-xl active:scale-100"
              >
                Search
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>

            {/* Quick links */}
            <div className="animate-fade-up stagger-4 mt-6 flex flex-wrap gap-3">
              {[
                { href: "/inventory?type=sale", label: "🏠 For Sale" },
                { href: "/inventory?type=rent", label: "🔑 For Rent" },
                { href: "/projects", label: "🏗️ New Projects" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="glass-card rounded-full px-4 py-2 text-sm font-medium text-white/80 hover:text-white hover:bg-white/20 transition"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom wave */}
        <div className="absolute bottom-0 left-0 right-0 overflow-hidden pointer-events-none">
          <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full block">
            <path
              d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
              fill="#fafaf9"
            />
          </svg>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          STATS STRIP — Bold coloured counters
          ═══════════════════════════════════════════ */}
      <section className="bg-white border-b border-stone-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-10">
          <div className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {siteConfig.stats.map((stat, i) => {
              const gradients = [
                "from-teal-500 to-emerald-400",
                "from-blue-500 to-cyan-400",
                "from-purple-500 to-pink-400",
                "from-amber-500 to-orange-400",
              ];
              const icons = [Users, Building2, Award, TrendingUp];
              const Icon = icons[i % icons.length];
              return (
                <div
                  key={stat.label}
                  className="card-lift animate-count-up rounded-2xl bg-gradient-to-br p-0.5 shadow-sm"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <div
                    className={`h-full rounded-2xl bg-gradient-to-br ${gradients[i]} p-5 text-white`}
                  >
                    <Icon className="h-6 w-6 mb-2 opacity-80" />
                    <p className="text-3xl font-black">{stat.value}</p>
                    <p className="text-sm font-medium text-white/80 mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          OUR VISION
          ═══════════════════════════════════════════ */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        {/* Coloured background split */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="h-full w-full bg-gradient-to-br from-slate-900 via-teal-950 to-slate-900" />
          {/* glowing orbs */}
          <div className="absolute top-10 left-10 w-72 h-72 rounded-full bg-teal-500/20 blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-blue-500/15 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 items-center lg:grid-cols-2">

            {/* Left: Text */}
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-400/30 bg-teal-400/10 px-4 py-2 mb-5">
                <Eye className="h-4 w-4 text-teal-300" />
                <span className="text-sm font-semibold text-teal-300 uppercase tracking-wider">
                  Our Vision
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                Building trust in every{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-emerald-300">
                  property deal
                </span>
              </h2>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed">
                {siteConfig.vision}
              </p>

              <ul className="mt-6 space-y-3">
                {siteConfig.visionPoints.map((point, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-teal-400 to-emerald-400">
                      <CheckCircle2 className="h-3 w-3 text-white" />
                    </span>
                    <span className="text-sm text-slate-300">{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={getDealerWhatsAppUrl(
                    `Hello ${siteConfig.dealerName}, I'd like to know more about your services.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105"
                >
                  <MessageCircle className="h-4 w-4" />
                  Talk to Us
                </a>
                <Link
                  href="/inventory"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <Layers className="h-4 w-4" />
                  Browse Properties
                </Link>
              </div>
            </div>

            {/* Right: Vision cards */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: Shield,
                  title: "100% Verified",
                  desc: "Every listing is vetted before it appears on the platform.",
                  gradient: "from-teal-500/20 to-teal-500/5",
                  iconColor: "text-teal-400",
                  border: "border-teal-500/20",
                },
                {
                  icon: Users,
                  title: "Client First",
                  desc: "We prioritise your goals above everything else.",
                  gradient: "from-blue-500/20 to-blue-500/5",
                  iconColor: "text-blue-400",
                  border: "border-blue-500/20",
                },
                {
                  icon: TrendingUp,
                  title: "Market Insight",
                  desc: "Deep local knowledge to help you invest wisely.",
                  gradient: "from-purple-500/20 to-purple-500/5",
                  iconColor: "text-purple-400",
                  border: "border-purple-500/20",
                },
                {
                  icon: Award,
                  title: "Award Quality",
                  desc: "Premium developments built to the highest standards.",
                  gradient: "from-amber-500/20 to-amber-500/5",
                  iconColor: "text-amber-400",
                  border: "border-amber-500/20",
                },
              ].map((card, i) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className={`card-lift rounded-2xl border ${card.border} bg-gradient-to-br ${card.gradient} p-5 backdrop-blur-sm`}
                    style={{ animationDelay: `${i * 0.1}s` }}
                  >
                    <Icon className={`h-7 w-7 mb-3 ${card.iconColor}`} />
                    <h3 className="text-sm font-bold text-white">{card.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {card.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FEATURED PROJECT SPOTLIGHT
          ═══════════════════════════════════════════ */}
      {featuredProject && (
        <section className="py-14 bg-white">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-8 flex items-end justify-between">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-100 to-emerald-100 px-3 py-1 mb-2">
                  <Building2 className="h-3.5 w-3.5 text-teal-700" />
                  <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                    Featured Project
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                  Atrium Hill — Now Selling
                </h2>
              </div>
              <Link
                href="/projects"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800 transition hover:bg-teal-100"
              >
                All Projects <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <ProjectCard project={featuredProject} />
          </div>
        </section>
      )}

      {/* ═══════════════════════════════════════════
          LATEST INVENTORY
          ═══════════════════════════════════════════ */}
      <section className="py-14 bg-gradient-to-br from-stone-50 to-slate-100">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 px-3 py-1 mb-2">
                <Layers className="h-3.5 w-3.5 text-blue-700" />
                <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
                  Latest Listings
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
                Fresh Inventory
              </h2>
            </div>
            <Link
              href="/inventory"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-800 transition hover:bg-blue-100"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {featuredInventory.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center text-sm text-slate-500">
              No listings yet — add properties from the{" "}
              <Link href="/admin" className="font-medium text-teal-700 underline">
                Dashboard
              </Link>
              .
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {featuredInventory.map((item, i) => (
                <div
                  key={item.id}
                  className="animate-fade-up"
                  style={{ animationDelay: `${i * 0.1}s` }}
                >
                  <InventoryCard item={item} />
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              href="/inventory"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-teal-600 px-7 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105 hover:shadow-blue-400/30 hover:shadow-xl active:scale-100"
            >
              Browse All Properties
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          HOW IT WORKS — 3 coloured steps
          ═══════════════════════════════════════════ */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-100 to-orange-100 px-4 py-2 mb-3">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <span className="text-xs font-bold uppercase tracking-wider text-amber-700">
                Simple Process
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
              How It Works
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                step: "01",
                title: "Browse & Filter",
                desc: "Search our verified inventory by type, area, price, and location.",
                gradient: "from-teal-500 to-emerald-400",
                bg: "from-teal-50 to-emerald-50",
              },
              {
                step: "02",
                title: "Share on WhatsApp",
                desc: "One click sends full property details to any contact instantly.",
                gradient: "from-green-500 to-teal-500",
                bg: "from-green-50 to-teal-50",
              },
              {
                step: "03",
                title: "Book a Site Visit",
                desc: "Connect directly with our team and visit the property at your convenience.",
                gradient: "from-blue-500 to-teal-500",
                bg: "from-blue-50 to-teal-50",
              },
            ].map((s, i) => (
              <div
                key={s.step}
                className={`card-lift rounded-2xl bg-gradient-to-br ${s.bg} p-6 border border-stone-200`}
                style={{ animationDelay: `${i * 0.15}s` }}
              >
                <div
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.gradient} text-white font-black text-sm mb-4 shadow-sm`}
                >
                  {s.step}
                </div>
                <h3 className="text-base font-bold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          CTA BANNER — Colourful gradient
          ═══════════════════════════════════════════ */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-500 p-8 sm:p-12 shadow-2xl">
            {/* Background decoration */}
            <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full bg-white/10 pointer-events-none" />

            <div className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Can&apos;t find what you need?
                </h3>
                <p className="mt-2 text-white/80 text-sm sm:text-base max-w-md">
                  Message {siteConfig.dealerName} on WhatsApp. We have off-market
                  deals and can arrange site visits within 24 hours.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                <a
                  href={getDealerWhatsAppUrl(
                    `Hello ${siteConfig.dealerName}, I am looking for a specific property. Can you help?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-bold text-teal-800 shadow-lg transition hover:scale-105 hover:shadow-xl active:scale-100"
                >
                  <MessageCircle className="h-4 w-4 text-green-600" />
                  Chat on WhatsApp
                </a>
                <Link
                  href="/inventory"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-white/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/20"
                >
                  <Search className="h-4 w-4" />
                  Search Listings
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
