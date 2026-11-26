import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-stone-200 bg-white pb-20 md:pb-0">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <h3 className="text-base font-semibold text-slate-900">
              {siteConfig.dealerName}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>
                <Link href="/inventory" className="hover:text-slate-900">
                  Property Inventory
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-slate-900">
                  Signature Projects
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-slate-900">
                  Dealer Dashboard
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Contact
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-slate-400" />
                <span>{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-slate-400" />
                <span>{siteConfig.email}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-stone-100 pt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} {siteConfig.dealerName}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
