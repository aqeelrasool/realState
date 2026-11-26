"use client";

import { useState } from "react";
import {
  Building2,
  Database,
  Layers,
  Lock,
  LogOut,
  Pencil,
  Plus,
  Share2,
  Trash2,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { InventoryItem, ListingType, ProjectItem, ProjectStatus } from "@/lib/types";
import {
  buildInventoryWhatsAppMessage,
  buildProjectWhatsAppMessage,
  formatPrice,
  getWhatsAppShareUrl,
} from "@/lib/whatsapp";

interface AdminDashboardProps {
  initialAuthenticated: boolean;
  initialInventory: InventoryItem[];
  initialProjects: ProjectItem[];
  storageMode: "supabase" | "demo";
}

export function AdminDashboard({
  initialAuthenticated,
  initialInventory,
  initialProjects,
  storageMode,
}: AdminDashboardProps) {
  const [authenticated, setAuthenticated] = useState(initialAuthenticated);
  const [passcode, setPasscode] = useState("");
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState<"inventory" | "projects">(
    "inventory"
  );
  const [inventory, setInventory] = useState<InventoryItem[]>(initialInventory);
  const [projects, setProjects] = useState<ProjectItem[]>(initialProjects);
  const [statusMessage, setStatusMessage] = useState("");

  // Inventory form state (minimal fields: Rent/Sale, Title, Price, Area, Description + optional Location/Image)
  const [editingInvId, setEditingInvId] = useState<string | null>(null);
  const [invType, setInvType] = useState<ListingType>("sale");
  const [invTitle, setInvTitle] = useState("");
  const [invPrice, setInvPrice] = useState("");
  const [invArea, setInvArea] = useState("");
  const [invLocation, setInvLocation] = useState("");
  const [invDescription, setInvDescription] = useState("");
  const [invImageUrl, setInvImageUrl] = useState("");
  const [invSaving, setInvSaving] = useState(false);

  // Project form state
  const [editingProjId, setEditingProjId] = useState<string | null>(null);
  const [projName, setProjName] = useState("");
  const [projStatus, setProjStatus] = useState<ProjectStatus>("Selling Now");
  const [projLocation, setProjLocation] = useState("");
  const [projPriceRange, setProjPriceRange] = useState("");
  const [projAreaRange, setProjAreaRange] = useState("");
  const [projHighlights, setProjHighlights] = useState("");
  const [projDescription, setProjDescription] = useState("");
  const [projImageUrl, setProjImageUrl] = useState("");
  const [projSaving, setProjSaving] = useState(false);

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(""), 3500);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    setAuthLoading(true);
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passcode }),
      });
      if (!res.ok) {
        const data = await res.json();
        setAuthError(data.error || "Invalid passcode");
      } else {
        setAuthenticated(true);
        setPasscode("");
      }
    } catch {
      setAuthError("Network error");
    } finally {
      setAuthLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth", { method: "DELETE" });
    setAuthenticated(false);
  };

  const resetInvForm = () => {
    setEditingInvId(null);
    setInvType("sale");
    setInvTitle("");
    setInvPrice("");
    setInvArea("");
    setInvLocation("");
    setInvDescription("");
    setInvImageUrl("");
  };

  const startEditInventory = (item: InventoryItem) => {
    setEditingInvId(item.id);
    setInvType(item.listing_type);
    setInvTitle(item.title);
    setInvPrice(String(item.price));
    setInvArea(item.area);
    setInvLocation(item.location || "");
    setInvDescription(item.description || "");
    setInvImageUrl(item.image_url || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveInventory = async (e: React.FormEvent) => {
    e.preventDefault();
    setInvSaving(true);
    try {
      const payload = {
        id: editingInvId,
        listing_type: invType,
        title: invTitle,
        price: Number(invPrice),
        area: invArea,
        location: invLocation,
        description: invDescription,
        image_url: invImageUrl,
      };
      const res = await fetch("/api/inventory", {
        method: editingInvId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save property");
        return;
      }
      if (editingInvId) {
        setInventory((prev) =>
          prev.map((i) => (i.id === editingInvId ? data.item : i))
        );
        notify("Property updated");
      } else {
        setInventory((prev) => [data.item, ...prev]);
        notify("Property added to inventory");
      }
      resetInvForm();
    } finally {
      setInvSaving(false);
    }
  };

  const handleDeleteInventory = async (id: string) => {
    if (!confirm("Delete this property?")) return;
    const res = await fetch(`/api/inventory?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setInventory((prev) => prev.filter((i) => i.id !== id));
      notify("Property deleted");
    }
  };

  const resetProjForm = () => {
    setEditingProjId(null);
    setProjName("");
    setProjStatus("Selling Now");
    setProjLocation("");
    setProjPriceRange("");
    setProjAreaRange("");
    setProjHighlights("");
    setProjDescription("");
    setProjImageUrl("");
  };

  const startEditProject = (proj: ProjectItem) => {
    setEditingProjId(proj.id);
    setProjName(proj.name);
    setProjStatus(proj.status);
    setProjLocation(proj.location);
    setProjPriceRange(proj.price_range);
    setProjAreaRange(proj.area_range);
    setProjHighlights((proj.highlights || []).join(", "));
    setProjDescription(proj.description || "");
    setProjImageUrl(proj.image_url || "");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    setProjSaving(true);
    try {
      const payload = {
        id: editingProjId,
        name: projName,
        status: projStatus,
        location: projLocation,
        price_range: projPriceRange,
        area_range: projAreaRange,
        highlights: projHighlights,
        description: projDescription,
        image_url: projImageUrl,
      };
      const res = await fetch("/api/projects", {
        method: editingProjId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        notify(data.error || "Failed to save project");
        return;
      }
      if (editingProjId) {
        setProjects((prev) =>
          prev.map((p) => (p.id === editingProjId ? data.item : p))
        );
        notify("Project updated");
      } else {
        setProjects((prev) => [data.item, ...prev]);
        notify("Project added");
      }
      resetProjForm();
    } finally {
      setProjSaving(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    const res = await fetch(`/api/projects?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setProjects((prev) => prev.filter((p) => p.id !== id));
      notify("Project deleted");
    }
  };

  if (!authenticated) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <div className="rounded-2xl border border-stone-200 bg-white p-6 shadow-xs sm:p-8">
          <div
            className="flex h-11 w-11 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: siteConfig.accentColor }}
          >
            <Lock className="h-5 w-5" />
          </div>
          <h1 className="mt-4 text-xl font-bold text-slate-900">
            Dealer Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Enter your admin passcode to manage Inventory and Projects. (Default
            demo passcode: <code className="font-mono text-slate-700">1234</code>)
          </p>

          <form onSubmit={handleLogin} className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Passcode
              </label>
              <input
                type="password"
                required
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                placeholder="Enter passcode"
                className="w-full rounded-xl border border-stone-200 bg-stone-50/50 px-3.5 py-2.5 text-sm outline-none focus:border-teal-600 focus:bg-white"
              />
            </div>
            {authError && (
              <p className="text-xs font-medium text-rose-600">{authError}</p>
            )}
            <button
              type="submit"
              disabled={authLoading}
              className="w-full rounded-xl py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
              style={{ backgroundColor: siteConfig.accentColor }}
            >
              {authLoading ? "Verifying..." : "Unlock Dashboard"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-24 sm:px-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Dealer Dashboard
          </h1>
          <div className="mt-1 flex items-center gap-2 text-xs text-slate-500">
            <Database className="h-3.5 w-3.5" />
            {storageMode === "supabase" ? (
              <span className="font-medium text-emerald-700">
                Connected to Supabase Cloud DB
              </span>
            ) : (
              <span className="font-medium text-amber-700">
                Demo Mode (Connect Supabase in Vercel / .env.local for persistent cloud DB)
              </span>
            )}
          </div>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-stone-50"
        >
          <LogOut className="h-3.5 w-3.5" />
          Lock
        </button>
      </div>

      {statusMessage && (
        <div className="mt-4 rounded-xl border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm font-medium text-teal-900">
          {statusMessage}
        </div>
      )}

      {/* Tabs */}
      <div className="mt-6 inline-flex rounded-xl bg-stone-200/70 p-1">
        <button
          type="button"
          onClick={() => setActiveTab("inventory")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === "inventory"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Layers className="h-4 w-4" />
          Inventory ({inventory.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab("projects")}
          className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition ${
            activeTab === "projects"
              ? "bg-white text-slate-900 shadow-xs"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Building2 className="h-4 w-4" />
          Projects ({projects.length})
        </button>
      </div>

      {/* INVENTORY TAB */}
      {activeTab === "inventory" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          {/* Minimal Add/Edit Form */}
          <form
            onSubmit={handleSaveInventory}
            className="h-fit space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                {editingInvId ? "Edit Property" : "Add New Property"}
              </h2>
              {editingInvId && (
                <button
                  type="button"
                  onClick={resetInvForm}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
              )}
            </div>

            {/* Rent / Sale Toggle */}
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-600">
                Listing Type *
              </label>
              <div className="grid grid-cols-2 gap-2 rounded-xl bg-stone-100 p-1">
                {(["sale", "rent"] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setInvType(t)}
                    className={`rounded-lg py-2 text-xs font-semibold uppercase tracking-wide transition ${
                      invType === t
                        ? "bg-white text-slate-900 shadow-xs"
                        : "text-slate-500 hover:text-slate-800"
                    }`}
                  >
                    For {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Property Title *
              </label>
              <input
                type="text"
                required
                value={invTitle}
                onChange={(e) => setInvTitle(e.target.value)}
                placeholder="e.g. 10 Marla Modern House"
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Price ({siteConfig.currency}) *
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  value={invPrice}
                  onChange={(e) => setInvPrice(e.target.value)}
                  placeholder="e.g. 25000000"
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Area *
                </label>
                <input
                  type="text"
                  required
                  value={invArea}
                  onChange={(e) => setInvArea(e.target.value)}
                  placeholder="e.g. 10 Marla"
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Description *
              </label>
              <textarea
                rows={3}
                required
                value={invDescription}
                onChange={(e) => setInvDescription(e.target.value)}
                placeholder="Key features, bedrooms, facing, etc."
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">
                  Location (optional)
                </label>
                <input
                  type="text"
                  value={invLocation}
                  onChange={(e) => setInvLocation(e.target.value)}
                  placeholder="e.g. DHA Phase 6"
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-500">
                  Image URL (optional)
                </label>
                <input
                  type="url"
                  value={invImageUrl}
                  onChange={(e) => setInvImageUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={invSaving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
              style={{ backgroundColor: siteConfig.accentColor }}
            >
              <Plus className="h-4 w-4" />
              {invSaving
                ? "Saving..."
                : editingInvId
                  ? "Update Property"
                  : "Add Property"}
            </button>
          </form>

          {/* Inventory List */}
          <div className="space-y-3 lg:col-span-7">
            {inventory.map((item) => {
              const waHref = getWhatsAppShareUrl(
                buildInventoryWhatsAppMessage(
                  item,
                  typeof window !== "undefined"
                    ? `${window.location.origin}/inventory?id=${item.id}`
                    : undefined
                )
              );
              return (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          item.listing_type === "rent"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-teal-50 text-teal-800"
                        }`}
                      >
                        {item.listing_type}
                      </span>
                      <span className="text-xs font-semibold text-slate-500">
                        {item.area}
                      </span>
                      {item.location && (
                        <span className="truncate text-xs text-slate-400">
                          • {item.location}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-1 truncate text-sm font-semibold text-slate-900">
                      {item.title}
                    </h3>
                    <p className="text-sm font-bold text-teal-700">
                      {formatPrice(item.price, item.listing_type)}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Share on WhatsApp"
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => startEditInventory(item)}
                      className="rounded-xl border border-stone-200 p-2 text-slate-600 hover:bg-stone-50"
                      title="Edit"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteInventory(item.id)}
                      className="rounded-xl border border-stone-200 p-2 text-rose-600 hover:bg-rose-50"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* PROJECTS TAB */}
      {activeTab === "projects" && (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <form
            onSubmit={handleSaveProject}
            className="h-fit space-y-4 rounded-2xl border border-stone-200 bg-white p-5 shadow-xs lg:col-span-5"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-slate-900">
                {editingProjId ? "Edit Project" : "Add New Project"}
              </h2>
              {editingProjId && (
                <button
                  type="button"
                  onClick={resetProjForm}
                  className="text-xs font-medium text-slate-500 hover:text-slate-800"
                >
                  Cancel
                </button>
              )}
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Project Name *
                </label>
                <input
                  type="text"
                  required
                  value={projName}
                  onChange={(e) => setProjName(e.target.value)}
                  placeholder="e.g. Atrium Hill"
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Status
                </label>
                <select
                  value={projStatus}
                  onChange={(e) =>
                    setProjStatus(e.target.value as ProjectStatus)
                  }
                  className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm outline-none focus:border-teal-600"
                >
                  <option value="Selling Now">Selling Now</option>
                  <option value="Upcoming">Upcoming</option>
                  <option value="Sold Out">Sold Out</option>
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Location *
              </label>
              <input
                type="text"
                required
                value={projLocation}
                onChange={(e) => setProjLocation(e.target.value)}
                placeholder="e.g. Hillside Boulevard, Sector C"
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Price Range *
                </label>
                <input
                  type="text"
                  required
                  value={projPriceRange}
                  onChange={(e) => setProjPriceRange(e.target.value)}
                  placeholder="e.g. 1.8 Cr – 4.5 Cr"
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600">
                  Area Range *
                </label>
                <input
                  type="text"
                  required
                  value={projAreaRange}
                  onChange={(e) => setProjAreaRange(e.target.value)}
                  placeholder="e.g. 1,100 – 2,800 sq ft"
                  className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
                />
              </div>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Highlights (comma-separated)
              </label>
              <input
                type="text"
                value={projHighlights}
                onChange={(e) => setProjHighlights(e.target.value)}
                placeholder="3-Year Plan, Gated Security, Sky Lounge"
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600">
                Description *
              </label>
              <textarea
                rows={3}
                required
                value={projDescription}
                onChange={(e) => setProjDescription(e.target.value)}
                placeholder="Describe the project..."
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Image URL (optional)
              </label>
              <input
                type="url"
                value={projImageUrl}
                onChange={(e) => setProjImageUrl(e.target.value)}
                placeholder="https://..."
                className="w-full rounded-xl border border-stone-200 px-3 py-2 text-sm outline-none focus:border-teal-600"
              />
            </div>

            <button
              type="submit"
              disabled={projSaving}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-semibold text-white transition hover:opacity-95 disabled:opacity-60"
              style={{ backgroundColor: siteConfig.accentColor }}
            >
              <Plus className="h-4 w-4" />
              {projSaving
                ? "Saving..."
                : editingProjId
                  ? "Update Project"
                  : "Add Project"}
            </button>
          </form>

          <div className="space-y-3 lg:col-span-7">
            {projects.map((proj) => {
              const waHref = getWhatsAppShareUrl(
                buildProjectWhatsAppMessage(
                  proj,
                  typeof window !== "undefined"
                    ? `${window.location.origin}/projects#${proj.slug}`
                    : undefined
                )
              );
              return (
                <div
                  key={proj.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold uppercase text-emerald-800">
                        {proj.status}
                      </span>
                      <span className="truncate text-xs text-slate-500">
                        {proj.location}
                      </span>
                    </div>
                    <h3 className="mt-1 truncate text-base font-semibold text-slate-900">
                      {proj.name}
                    </h3>
                    <p className="text-xs text-slate-600">
                      {siteConfig.currency} {proj.price_range} • {proj.area_range}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-1.5">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
                    >
                      <Share2 className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => startEditProject(proj)}
                      className="rounded-xl border border-stone-200 p-2 text-slate-600 hover:bg-stone-50"
                      title="Edit"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteProject(proj.id)}
                      className="rounded-xl border border-stone-200 p-2 text-rose-600 hover:bg-rose-50"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
