"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import { InventoryItem } from "@/lib/types";
import { InventoryCard } from "./InventoryCard";

interface InventoryClientProps {
  initialItems: InventoryItem[];
}

export function InventoryClient({ initialItems }: InventoryClientProps) {
  const searchParams = useSearchParams();

  const [query, setQuery] = useState(searchParams.get("q") || "");
  const [listingType, setListingType] = useState<"all" | "sale" | "rent">(
    searchParams.get("type") === "rent"
      ? "rent"
      : searchParams.get("type") === "sale"
        ? "sale"
        : "all"
  );
  const [areaFilter, setAreaFilter] = useState("all");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortBy, setSortBy] = useState<"newest" | "price-asc" | "price-desc">(
    "newest"
  );
  const [showFilters, setShowFilters] = useState(false);

  const uniqueAreas = useMemo(() => {
    const set = new Set<string>();
    initialItems.forEach((item) => {
      if (item.area.trim()) set.add(item.area.trim());
    });
    return Array.from(set).sort();
  }, [initialItems]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const min = minPrice ? Number(minPrice) : null;
    const max = maxPrice ? Number(maxPrice) : null;

    const list = initialItems.filter((item) => {
      if (listingType !== "all" && item.listing_type !== listingType) {
        return false;
      }
      if (areaFilter !== "all" && item.area.trim() !== areaFilter) {
        return false;
      }
      if (min !== null && !Number.isNaN(min) && item.price < min) {
        return false;
      }
      if (max !== null && !Number.isNaN(max) && item.price > max) {
        return false;
      }
      if (q) {
        const haystack = [
          item.title,
          item.area,
          item.location,
          item.description,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return [...list].sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }, [initialItems, query, listingType, areaFilter, minPrice, maxPrice, sortBy]);

  const hasActiveFilters =
    query !== "" ||
    listingType !== "all" ||
    areaFilter !== "all" ||
    minPrice !== "" ||
    maxPrice !== "";

  const resetFilters = () => {
    setQuery("");
    setListingType("all");
    setAreaFilter("all");
    setMinPrice("");
    setMaxPrice("");
    setSortBy("newest");
  };

  return (
    <div className="space-y-6">
      {/* Filter Bar */}
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {/* Segmented Rent / Sale / All */}
          <div className="inline-flex rounded-xl bg-stone-100 p-1">
            {(
              [
                { value: "all", label: "All" },
                { value: "sale", label: "For Sale" },
                { value: "rent", label: "For Rent" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setListingType(opt.value)}
                className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  listingType === opt.value
                    ? "bg-white text-slate-900 shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Search + Toggle Advanced Filters */}
          <div className="flex flex-1 gap-2 md:max-w-md">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, area, location..."
                className="w-full rounded-xl border border-stone-200 bg-stone-50/50 py-2 pl-9 pr-3 text-sm text-slate-900 outline-none transition focus:border-teal-600 focus:bg-white"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowFilters((s) => !s)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-medium transition sm:text-sm ${
                showFilters
                  ? "border-teal-600 bg-teal-50 text-teal-800"
                  : "border-stone-200 bg-white text-slate-700 hover:bg-stone-50"
              }`}
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span className="hidden sm:inline">Filters</span>
            </button>
          </div>
        </div>

        {/* Expandable Advanced Filters */}
        {showFilters && (
          <div className="mt-4 grid gap-3 border-t border-stone-100 pt-4 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Area / Size
              </label>
              <select
                value={areaFilter}
                onChange={(e) => setAreaFilter(e.target.value)}
                className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-teal-600"
              >
                <option value="all">All Areas</option>
                {uniqueAreas.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Min Price
              </label>
              <input
                type="number"
                min={0}
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="e.g. 50000"
                className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Max Price
              </label>
              <input
                type="number"
                min={0}
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="e.g. 50000000"
                className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-teal-600"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-500">
                Sort By
              </label>
              <select
                value={sortBy}
                onChange={(e) =>
                  setSortBy(
                    e.target.value as "newest" | "price-asc" | "price-desc"
                  )
                }
                className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-teal-600"
              >
                <option value="newest">Newest First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        )}
      </div>

      {/* Results Count + Clear */}
      <div className="flex items-center justify-between text-xs text-slate-500 sm:text-sm">
        <p>
          Showing <span className="font-semibold text-slate-800">{filtered.length}</span>{" "}
          {filtered.length === 1 ? "property" : "properties"}
        </p>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center gap-1 font-medium text-teal-700 hover:text-teal-800"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-stone-300 bg-white p-12 text-center">
          <p className="text-base font-medium text-slate-800">
            No properties match your filters
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try clearing some filters or searching a different area.
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="mt-4 rounded-xl bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
            >
              Show All Properties
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <InventoryCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
