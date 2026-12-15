import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, Wrench, Layers, CheckCircle2 } from "lucide-react";
import { BRAND_PARTNERS, CATEGORIES, HARDWARE_PRODUCTS, STORE_INFO } from "@/lib/data";
import { CatalogExplorer } from "@/components/sections/CatalogExplorer";
import { FastenerCalculator } from "@/components/sections/FastenerCalculator";
import { SafeImage } from "@/components/ui/SafeImage";

export default function HomePage() {
  return (
    <>
      {/* Industrial Workshop Hero */}
      <section className="relative bg-obsidian text-white overflow-hidden border-b border-obsidian-border">
        <div className="absolute inset-0 workshop-grid opacity-70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ambervolt bg-ambervolt/10 border border-ambervolt/30 px-3 py-1.5 rounded mb-6">
              <Wrench className="w-3.5 h-3.5" /> Peenya Industrial Supply Hub · 4,800+ SKUs
            </span>

            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] mb-6">
              Pro-Grade Tools,{" "}
              <span className="text-ambervolt">Fasteners</span> & Switchgear Built for Active Sites.
            </h1>

            <p className="text-steel-200 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              Direct trade pricing for MEP contractors, fabrication yards, and civil builders. Add
              SKUs to your live Quote List for instant bulk-tier discounts and GST invoicing.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 h-12 px-6 rounded bg-ambervolt hover:bg-ambervolt-600 text-obsidian font-heading font-bold text-sm transition-colors"
              >
                Browse Full SKU Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 h-12 px-6 rounded border border-obsidian-border bg-obsidian-light hover:border-ambervolt text-white font-heading font-semibold text-sm transition-colors"
              >
                Open Anchor Calculator
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-obsidian-border pt-6 max-w-xl">
              <div>
                <p className="font-mono text-2xl font-bold text-ambervolt">4,800+</p>
                <p className="text-xs text-steel-400">Active Industrial SKUs</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-white">2 Hr</p>
                <p className="text-xs text-steel-400">Peenya Dispatch Turnaround</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-white">30 Day</p>
                <p className="text-xs text-steel-400">GST Trade Credit</p>
              </div>
            </div>
          </div>

          {/* Right Technical Bench Card */}
          <div className="lg:col-span-5">
            <div className="rounded-md border border-obsidian-border bg-obsidian-light overflow-hidden shadow-2xl">
              <div className="relative h-64 border-b border-obsidian-border">
                <SafeImage
                  src="https://images.unsplash.com/photo-1504148455328-c376907d081c?w=1000&q=85"
                  alt="Industrial workshop power tools and hardware"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono text-xs bg-obsidian/90 text-ambervolt px-2.5 py-1 rounded border border-ambervolt/40">
                    ISO 9001 DEPOT
                  </span>
                  <span className="font-mono text-xs text-white bg-obsidian/80 px-2.5 py-1 rounded">
                    {HARDWARE_PRODUCTS.length} Featured Specs
                  </span>
                </div>
              </div>

              <div className="p-5 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-steel-400">
                  Quick Department Jump
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat}
                      href={`/catalog?category=${encodeURIComponent(cat)}`}
                      className="px-3 py-2 rounded bg-obsidian border border-obsidian-border hover:border-ambervolt text-xs font-medium text-steel-100 flex items-center justify-between transition-colors"
                    >
                      <span className="truncate">{cat}</span>
                      <ArrowRight className="w-3 h-3 text-ambervolt flex-shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trade Guarantees Bar */}
      <section className="bg-white border-b border-steel-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              icon: Truck,
              title: "Same-Day Site Runner",
              desc: STORE_INFO.dispatchCutoff,
            },
            {
              icon: ShieldCheck,
              title: "Batch & Pull-Test Certs",
              desc: "Mill test & calibration certificates provided on request",
            },
            {
              icon: Layers,
              title: "Automatic Bulk Tiers",
              desc: "6% to 15% volume rebates applied live in your Quote List",
            },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3">
              <div className="w-10 h-10 rounded bg-steel-50 border border-steel-200 flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5 text-ambervolt-600" />
              </div>
              <div>
                <h2 className="font-heading font-bold text-sm text-obsidian">{title}</h2>
                <p className="text-xs text-steel-600 mt-0.5">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Catalog Explorer */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-ambervolt-700 font-semibold mb-1">
              Live Trade Inventory
            </p>
            <h2 className="font-heading font-bold text-3xl text-obsidian">
              Filterable Hardware Catalog
            </h2>
          </div>
          <Link
            href="/catalog"
            className="inline-flex items-center gap-1.5 text-sm font-heading font-bold text-obsidian hover:text-ambervolt-700"
          >
            Open Fullscreen Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <CatalogExplorer />
      </section>

      {/* Interactive Engineering Calculator */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FastenerCalculator />
      </section>

      {/* Authorized Brand Partners */}
      <section className="py-16 bg-white border-t border-steel-200 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="font-mono text-xs uppercase tracking-widest text-ambervolt-700 font-semibold mb-1">
              OEM Authorized Stockist
            </p>
            <h2 className="font-heading font-bold text-3xl text-obsidian">
              Certified Hardware Brands
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BRAND_PARTNERS.map((brand) => (
              <div
                key={brand.name}
                className="p-5 rounded-md border border-steel-200 bg-steel-50/60 flex items-start justify-between gap-4"
              >
                <div>
                  <h3 className="font-heading font-bold text-base text-obsidian">
                    {brand.name}
                  </h3>
                  <p className="text-xs text-steel-600 mt-1">{brand.specialty}</p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] bg-white border border-steel-200 px-2.5 py-1 rounded text-obsidian flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {brand.warranty}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
