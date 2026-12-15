import type { Metadata } from "next";
import { CatalogExplorer } from "@/components/sections/CatalogExplorer";

export const metadata: Metadata = {
  title: "Hardware SKU Catalog",
  description: "Search and filter industrial tools, fasteners, switchgear, valves, and PPE.",
};

export default function CatalogPage({
  searchParams,
}: {
  searchParams: { category?: string; q?: string };
}) {
  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-ambervolt-700 font-semibold mb-1">
          Peenya Warehouse Stock
        </p>
        <h1 className="font-heading font-bold text-4xl text-obsidian">
          Industrial Hardware Catalog
        </h1>
        <p className="text-steel-600 mt-2 max-w-2xl text-sm sm:text-base">
          Inspect datasheets or add bulk quantities directly into your Trade Quote List for live
          tier discounts.
        </p>
      </div>

      <CatalogExplorer
        initialCategory={searchParams.category || "All"}
        initialQuery={searchParams.q || ""}
      />
    </section>
  );
}
