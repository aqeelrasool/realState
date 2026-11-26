import { Suspense } from "react";
import { InventoryClient } from "@/components/InventoryClient";
import { fetchInventory } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Property Inventory",
};

export default async function InventoryPage() {
  const { items } = await fetchInventory();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 pb-20 sm:px-6 sm:py-10">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Property Inventory
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Filter properties by Rent or Sale, Price, and Area. Share any listing
          to WhatsApp in one click.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center text-sm text-slate-500">
            Loading inventory...
          </div>
        }
      >
        <InventoryClient initialItems={items} />
      </Suspense>
    </div>
  );
}
