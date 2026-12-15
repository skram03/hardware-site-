"use client";

import { useState } from "react";
import { Plus, Check, FileText, Star } from "lucide-react";
import type { HardwareProduct } from "@/types";
import { formatINR } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";
import { useQuote } from "@/components/providers/QuoteProvider";

interface ProductCardProps {
  product: HardwareProduct;
  onInspect: (product: HardwareProduct) => void;
}

export function ProductCard({ product, onInspect }: ProductCardProps) {
  const { addItem } = useQuote();
  const [justAdded, setJustAdded] = useState(false);

  const handleQuickAdd = () => {
    addItem(product, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col rounded-md border border-steel-200 bg-white overflow-hidden transition-all duration-200 hover:border-obsidian hover:shadow-lg">
      {/* Top SKU / Stock bar */}
      <div className="flex items-center justify-between px-3.5 py-2 bg-obsidian text-white border-b border-obsidian-border">
        <span className="font-mono text-[11px] tracking-wider text-ambervolt font-semibold">
          {product.sku}
        </span>
        <span className="inline-flex items-center gap-1 font-mono text-[11px] text-emerald-400">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          IN STOCK
        </span>
      </div>

      {/* Image */}
      <div className="relative h-48 bg-steel-50 overflow-hidden border-b border-steel-200">
        <SafeImage
          src={product.image}
          alt={product.name}
          fallbackLabel={product.sku}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <span className="absolute bottom-2.5 left-2.5 bg-obsidian/90 text-white font-mono text-[10px] uppercase tracking-wider px-2 py-1 rounded">
          {product.brand}
        </span>
        <span className="absolute bottom-2.5 right-2.5 bg-white/95 text-obsidian font-mono text-[11px] font-bold px-2 py-1 rounded inline-flex items-center gap-1">
          <Star className="w-3 h-3 text-ambervolt fill-ambervolt" />
          {product.rating}
        </span>
      </div>

      {/* Body */}
      <div className="flex-1 p-4 flex flex-col justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-wider text-steel-600 mb-1">
            {product.category}
          </p>
          <h3 className="font-heading font-bold text-base text-obsidian leading-snug mb-3">
            {product.name}
          </h3>

          {/* Technical Spec Pills */}
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.specs.map((spec) => (
              <span
                key={spec}
                className="font-mono text-[11px] bg-steel-50 border border-steel-200 text-steel-800 px-2 py-0.5 rounded"
              >
                {spec}
              </span>
            ))}
          </div>
        </div>

        {/* Pricing + Actions */}
        <div className="pt-3 border-t border-steel-100">
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="font-mono text-lg font-bold text-obsidian">
                {formatINR(product.price)}
              </span>
              <span className="text-xs text-steel-600"> / {product.unit}</span>
            </div>
            <span className="font-mono text-[11px] text-ambervolt-700 font-semibold">
              -{product.bulkDiscountPct}% @ {product.bulkMinQty}+
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onInspect(product)}
              className="h-10 rounded border border-steel-200 hover:border-obsidian bg-steel-50 text-obsidian font-heading font-semibold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              <FileText className="w-3.5 h-3.5" />
              Specs
            </button>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="h-10 rounded bg-ambervolt hover:bg-ambervolt-600 text-obsidian font-heading font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
            >
              {justAdded ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Added
                </>
              ) : (
                <>
                  <Plus className="w-3.5 h-3.5" /> Add Quote
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
