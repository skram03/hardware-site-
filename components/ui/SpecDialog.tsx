"use client";

import { useEffect, useRef, useState } from "react";
import { X, Plus, Check, ShieldCheck } from "lucide-react";
import type { HardwareProduct } from "@/types";
import { formatINR } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";
import { useQuote } from "@/components/providers/QuoteProvider";

interface SpecDialogProps {
  product: HardwareProduct | null;
  onClose: () => void;
}

export function SpecDialog({ product, onClose }: SpecDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const { addItem } = useQuote();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product && !dialog.open) {
      setQty(1);
      setAdded(false);
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    let pressedOutside = false;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && outside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="spec-dialog-title"
      onClose={onClose}
      className="m-auto w-[min(94vw,46rem)] rounded-md border border-obsidian-border bg-white p-0 text-obsidian shadow-2xl"
    >
      {product && (
        <div className="flex flex-col">
          <div className="flex items-center justify-between border-b border-steel-200 bg-obsidian px-6 py-4 text-white">
            <div>
              <span className="font-mono text-xs text-volt tracking-wider uppercase">
                SKU {product.sku} · {product.brand}
              </span>
              <h1 id="spec-dialog-title" className="font-heading text-xl font-bold mt-0.5">
                {product.name}
              </h1>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close specifications"
              className="rounded-md p-2 text-steel-200 hover:bg-obsidian-surface hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-ambervolt"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
            <div className="relative h-60 rounded-md overflow-hidden border border-steel-200 bg-steel-50">
              <SafeImage
                src={product.image}
                alt={product.name}
                fallbackLabel={product.sku}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 90vw, 350px"
              />
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="text-sm text-steel-600 leading-relaxed mb-4">
                  {product.description}
                </p>

                <div className="border border-steel-200 rounded-md overflow-hidden mb-4">
                  <div className="bg-steel-50 px-3 py-1.5 border-b border-steel-200 font-mono text-[11px] uppercase tracking-wider text-steel-600 font-semibold">
                    Technical Datasheet
                  </div>
                  <dl className="divide-y divide-steel-100 text-xs">
                    {product.datasheetSummary.map((row) => (
                      <div key={row.label} className="flex justify-between px-3 py-2">
                        <dt className="text-steel-600">{row.label}</dt>
                        <dd className="font-mono font-semibold text-obsidian">{row.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              <div className="border-t border-steel-200 pt-4">
                <div className="flex items-baseline justify-between mb-3">
                  <div>
                    <span className="font-mono text-2xl font-bold text-obsidian">
                      {formatINR(product.price)}
                    </span>
                    <span className="text-xs text-steel-600 ml-1">/ {product.unit}</span>
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono text-xs bg-volt-light text-volt-dark border border-volt/30 px-2 py-1 rounded">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {product.bulkDiscountPct}% off on {product.bulkMinQty}+
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <label htmlFor="spec-qty" className="sr-only">
                    Quantity
                  </label>
                  <input
                    id="spec-qty"
                    type="number"
                    min={1}
                    max={500}
                    value={qty}
                    onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                    className="w-20 h-11 rounded-md border border-steel-200 px-3 font-mono text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-ambervolt"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      addItem(product, qty);
                      setAdded(true);
                    }}
                    className="flex-1 h-11 inline-flex items-center justify-center gap-2 rounded-md bg-ambervolt hover:bg-ambervolt-600 text-white font-heading font-bold text-sm transition-colors"
                  >
                    {added ? (
                      <>
                        <Check className="w-4 h-4" /> Added to Quote List
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" /> Add to Quote List
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
