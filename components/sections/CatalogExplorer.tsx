"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { CATEGORIES, HARDWARE_PRODUCTS } from "@/lib/data";
import type { HardwareCategory, HardwareProduct } from "@/types";
import { ProductCard } from "@/components/ui/ProductCard";
import { SpecDialog } from "@/components/ui/SpecDialog";

interface CatalogExplorerProps {
  initialCategory?: string;
  initialQuery?: string;
}

export function CatalogExplorer({
  initialCategory = "All",
  initialQuery = "",
}: CatalogExplorerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [sortBy, setSortBy] = useState<"featured" | "price-asc" | "price-desc">("featured");
  const [inspecting, setInspecting] = useState<HardwareProduct | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = HARDWARE_PRODUCTS.filter((item) => {
      const catMatch =
        selectedCategory === "All" || item.category === (selectedCategory as HardwareCategory);
      const qMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.sku.toLowerCase().includes(q) ||
        item.brand.toLowerCase().includes(q) ||
        item.specs.some((s) => s.toLowerCase().includes(q));
      return catMatch && qMatch;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [selectedCategory, query, sortBy]);

  return (
    <div className="space-y-6">
      {/* Filter & Search Toolbar */}
      <div className="bg-white border border-steel-200 rounded-md p-4 space-y-4">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
          <search className="flex-1 max-w-md">
            <label htmlFor="catalog-search" className="sr-only">
              Filter catalog by SKU, brand, or product name
            </label>
            <div className="relative">
              <input
                id="catalog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by SKU (FV-PT...), brand, or keyword..."
                className="w-full h-11 pl-10 pr-4 rounded border border-steel-200 text-sm focus:outline-none focus:border-obsidian"
              />
              <Search className="w-4 h-4 text-steel-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
          </search>

          <div className="flex items-center gap-3">
            <label htmlFor="catalog-sort" className="font-mono text-xs text-steel-600 uppercase">
              Sort:
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="h-11 px-3 rounded border border-steel-200 bg-white text-sm font-medium"
            >
              <option value="featured">Recommended SKUs</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Hardware departments"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {["All", ...CATEGORIES].map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`relative flex-none px-3.5 py-2 text-xs font-heading font-semibold rounded border transition-colors ${
                  active
                    ? "bg-obsidian text-white border-obsidian"
                    : "bg-steel-50 text-steel-800 border-steel-200 hover:border-obsidian"
                }`}
              >
                {cat}
                {active && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-ambervolt"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <p className="font-mono text-xs text-steel-600">
        Showing <span className="font-bold text-obsidian">{filtered.length}</span> trade SKUs
      </p>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-dashed border-steel-200 rounded-md p-12 text-center">
          <p className="font-heading font-bold text-lg text-obsidian mb-1">
            No matching hardware SKUs
          </p>
          <p className="text-sm text-steel-600 mb-4">
            Try clearing your search filter or switching departments.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setQuery("");
            }}
            className="px-4 py-2 rounded bg-obsidian text-white text-xs font-heading font-bold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onInspect={setInspecting}
            />
          ))}
        </div>
      )}

      <SpecDialog product={inspecting} onClose={() => setInspecting(null)} />
    </div>
  );
}
