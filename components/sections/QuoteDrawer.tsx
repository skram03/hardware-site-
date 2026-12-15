"use client";

import { useEffect, useRef, useState } from "react";
import { X, Trash2, Plus, Minus, Send, MessageSquare, CheckCircle2 } from "lucide-react";
import { useQuote } from "@/components/providers/QuoteProvider";
import { formatINR } from "@/lib/utils";
import { STORE_INFO } from "@/lib/data";

export function QuoteDrawer() {
  const {
    items,
    drawerOpen,
    setDrawerOpen,
    updateQty,
    removeItem,
    clearAll,
    subtotal,
    totalSavings,
  } = useQuote();

  const dialogRef = useRef<HTMLDialogElement>(null);
  const [customerPhone, setCustomerPhone] = useState("");
  const [siteLocation, setSiteLocation] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (drawerOpen && !dialog.open) {
      setSent(false);
      dialog.showModal();
    } else if (!drawerOpen && dialog.open) {
      dialog.close();
    }
  }, [drawerOpen]);

  const handleSendWhatsApp = () => {
    const lines = items.map(
      (i) =>
        `- ${i.product.sku} | ${i.product.name} x ${i.quantity} ${i.product.unit} (${formatINR(i.product.price * i.quantity)})`
    );
    const msg = [
      `Hello Forge & Volt Team, I need a trade quote:`,
      ...lines,
      `Estimated Subtotal: ${formatINR(subtotal)}`,
      siteLocation ? `Site: ${siteLocation}` : "",
      customerPhone ? `Callback: ${customerPhone}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    window.open(
      `https://wa.me/${STORE_INFO.rawPhone}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleQuickRFQ = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerPhone.trim() || items.length === 0) return;

    await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: "Trade Quote Request",
        phone: customerPhone,
        email: "rfq-drawer@forgeandvolt.in",
        location: siteLocation || "Bengaluru",
        service: "Bulk Hardware RFQ",
        message: items
          .map((i) => `${i.product.sku}: ${i.quantity} ${i.product.unit}`)
          .join(", "),
      }),
    }).catch(() => {});
    setSent(true);
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="quote-drawer-title"
      onClose={() => setDrawerOpen(false)}
      className="ml-auto mr-0 my-0 h-dvh max-h-dvh w-[min(100vw,28rem)] border-l border-obsidian-border bg-white p-0 text-obsidian shadow-2xl"
    >
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between bg-obsidian text-white px-5 py-4 border-b border-obsidian-border">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-widest text-ambervolt">
              Active RFQ Manifest
            </p>
            <h1 id="quote-drawer-title" className="font-heading font-bold text-lg">
              Trade Quote List ({items.length})
            </h1>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close quote drawer"
            className="p-2 rounded-md text-steel-200 hover:bg-obsidian-surface hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="text-center py-16 px-4 border border-dashed border-steel-200 rounded-md">
              <p className="font-heading font-bold text-obsidian mb-1">Your quote list is empty</p>
              <p className="text-sm text-steel-600">
                Add power tools, fasteners, electricals, or valves from the catalog to build a bulk trade RFQ.
              </p>
            </div>
          ) : (
            items.map(({ product, quantity }) => {
              const isBulk = quantity >= product.bulkMinQty;
              return (
                <div
                  key={product.id}
                  className="border border-steel-200 rounded-md p-3.5 bg-steel-50/50"
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="font-mono text-[11px] text-ambervolt-700 font-semibold">
                        {product.sku}
                      </span>
                      <h2 className="font-heading font-bold text-sm text-obsidian leading-snug">
                        {product.name}
                      </h2>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(product.id)}
                      aria-label={`Remove ${product.name}`}
                      className="text-steel-400 hover:text-red-600 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center border border-steel-200 rounded bg-white">
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, quantity - 1)}
                        aria-label="Decrease quantity"
                        className="w-8 h-8 flex items-center justify-center hover:bg-steel-100"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-10 text-center font-mono text-xs font-bold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(product.id, quantity + 1)}
                        aria-label="Increase quantity"
                        className="w-8 h-8 flex items-center justify-center hover:bg-steel-100"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="font-mono text-sm font-bold text-obsidian">
                        {formatINR(product.price * quantity)}
                      </p>
                      <p className="font-mono text-[11px] text-steel-600">
                        {isBulk
                          ? `${product.bulkDiscountPct}% bulk tier applied`
                          : `Add ${product.bulkMinQty - quantity} more for -${product.bulkDiscountPct}%`}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-steel-200 bg-steel-50 p-5 space-y-3">
            <div className="space-y-1 text-sm">
              {totalSavings > 0 && (
                <div className="flex justify-between text-emerald-700 font-mono text-xs font-semibold">
                  <span>Bulk Tier Savings</span>
                  <span>- {formatINR(totalSavings)}</span>
                </div>
              )}
              <div className="flex justify-between items-baseline">
                <span className="font-heading font-bold text-obsidian">Estimated Total</span>
                <span className="font-mono text-xl font-bold text-obsidian">
                  {formatINR(subtotal)}
                </span>
              </div>
            </div>

            {sent ? (
              <div className="rounded-md bg-emerald-50 border border-emerald-200 p-3 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                RFQ logged! Our Peenya desk will call you within 30 minutes.
              </div>
            ) : (
              <form onSubmit={handleQuickRFQ} className="space-y-2">
                <input
                  type="tel"
                  required
                  placeholder="Your Phone / Site Contact *"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full h-10 px-3 rounded border border-steel-200 bg-white text-sm"
                />
                <input
                  type="text"
                  placeholder="Delivery Area (e.g. Peenya, Whitefield)"
                  value={siteLocation}
                  onChange={(e) => setSiteLocation(e.target.value)}
                  className="w-full h-10 px-3 rounded border border-steel-200 bg-white text-sm"
                />
                <button
                  type="submit"
                  className="w-full h-11 rounded-md bg-obsidian hover:bg-obsidian-light text-white font-heading font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <Send className="w-4 h-4 text-ambervolt" /> Request Official GST Quote
                </button>
              </form>
            )}

            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleSendWhatsApp}
                className="flex-1 h-10 rounded-md bg-ambervolt hover:bg-ambervolt-600 text-obsidian font-heading font-bold text-xs inline-flex items-center justify-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" /> Send on WhatsApp
              </button>
              <button
                type="button"
                onClick={clearAll}
                className="px-3 h-10 rounded-md border border-steel-200 bg-white text-xs font-semibold text-steel-600 hover:text-red-600"
              >
                Clear
              </button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}
