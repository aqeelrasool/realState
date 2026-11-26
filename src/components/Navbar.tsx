"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  Download,
  Home,
  LayoutDashboard,
  Layers,
  MessageCircle,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { getDealerWhatsAppUrl } from "@/lib/whatsapp";
import { usePwaInstall } from "./PwaRegister";

const NAV_ITEMS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/inventory", label: "Inventory", icon: Layers },
  { href: "/projects", label: "Projects", icon: Building2 },
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
];

export function Navbar() {
  const pathname = usePathname();
  const { canInstall, triggerInstall } = usePwaInstall();

  const whatsappContactUrl = getDealerWhatsAppUrl(
    `Hello ${siteConfig.dealerName}, I would like to inquire about a property.`
  );

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span
              className="flex h-9 w-9 items-center justify-center rounded-xl text-white shadow-sm"
              style={{ backgroundColor: siteConfig.accentColor }}
            >
              <Building2 className="h-5 w-5" />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-semibold tracking-tight text-slate-900">
                {siteConfig.dealerName}
              </span>
              <span className="hidden text-[11px] text-slate-500 sm:block">
                {siteConfig.tagline}
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-lg px-3.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-stone-100 text-slate-900"
                      : "text-slate-600 hover:bg-stone-50 hover:text-slate-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {canInstall && (
              <button
                onClick={triggerInstall}
                type="button"
                className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-xs transition hover:bg-stone-50"
              >
                <Download className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Install App</span>
                <span className="sm:hidden">Install</span>
              </button>
            )}
            <a
              href={whatsappContactUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-medium text-white shadow-xs transition hover:opacity-95 sm:text-sm"
              style={{ backgroundColor: siteConfig.accentColor }}
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Bottom App Navigation Bar (PWA friendly) */}
      <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 backdrop-blur-md md:hidden pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-4">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] font-medium transition-colors ${
                  active ? "text-teal-700" : "text-slate-500"
                }`}
              >
                <Icon className="h-5 w-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
