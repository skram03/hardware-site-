"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ShieldCheck, Truck, Wrench, Layers, CheckCircle2 } from "lucide-react";
import { BRAND_PARTNERS, CATEGORIES, HARDWARE_PRODUCTS, STORE_INFO } from "@/lib/data";
import { CatalogExplorer } from "@/components/sections/CatalogExplorer";
import { FastenerCalculator } from "@/components/sections/FastenerCalculator";
import { HardwareHeroCanvas } from "@/components/three/HardwareHeroCanvas";

gsap.registerPlugin(ScrollTrigger);

export function HardwareHomeClient() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".hw-hero-item", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.09,
        ease: "power3.out",
      });

      gsap.utils.toArray<HTMLElement>(".hw-reveal").forEach((el) => {
        gsap.from(el, {
          y: 28,
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* Emerald + White + Tangerine 3D Hero */}
      <section className="relative bg-obsidian text-white overflow-hidden border-b border-obsidian-border">
        <div className="absolute inset-0 workshop-grid opacity-55" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <span className="hw-hero-item inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-ambervolt bg-white/10 border border-ambervolt/40 px-3 py-1.5 rounded mb-6">
              <Wrench className="w-3.5 h-3.5" /> Peenya Industrial Supply Hub · 4,800+ SKUs
            </span>

            <h1 className="hw-hero-item font-heading font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.06] mb-6">
              Pro-Grade Tools,{" "}
              <span className="text-ambervolt">Fasteners</span> & Switchgear Built for Active Sites.
            </h1>

            <p className="hw-hero-item text-white/85 text-base sm:text-lg leading-relaxed max-w-2xl mb-8">
              Direct trade pricing for MEP contractors, fabrication yards, and civil builders. Add
              SKUs to your live Quote List for instant bulk-tier discounts and GST invoicing.
            </p>

            <div className="hw-hero-item flex flex-wrap gap-3 mb-10">
              <Link
                href="/catalog"
                className="inline-flex items-center gap-2 h-12 px-6 rounded bg-ambervolt hover:bg-ambervolt-600 text-steel-800 font-heading font-bold text-sm transition-colors"
              >
                Browse Full SKU Catalog
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/calculator"
                className="inline-flex items-center gap-2 h-12 px-6 rounded border border-white/30 bg-white/10 hover:bg-white/20 text-white font-heading font-semibold text-sm transition-colors"
              >
                Open Anchor Calculator
              </Link>
            </div>

            <div className="hw-hero-item grid grid-cols-3 gap-4 border-t border-white/15 pt-6 max-w-xl">
              <div>
                <p className="font-mono text-2xl font-bold text-ambervolt">4,800+</p>
                <p className="text-xs text-white/75">Active Industrial SKUs</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-white">2 Hr</p>
                <p className="text-xs text-white/75">Peenya Dispatch Turnaround</p>
              </div>
              <div>
                <p className="font-mono text-2xl font-bold text-white">30 Day</p>
                <p className="text-xs text-white/75">GST Trade Credit</p>
              </div>
            </div>
          </div>

          {/* Right Interactive Three.js 3D Assembly & Quick Jump */}
          <div className="lg:col-span-5">
            <div className="hw-hero-item rounded-md border border-obsidian-border bg-obsidian-light overflow-hidden shadow-2xl">
              <div className="relative h-64 border-b border-obsidian-border bg-gradient-to-br from-obsidian-light via-obsidian to-[#072D21]">
                <HardwareHeroCanvas />
                <div className="absolute top-3 left-3 font-mono text-[10px] uppercase tracking-wider bg-white/10 text-ambervolt px-2.5 py-1 rounded border border-ambervolt/40">
                  Interactive 3D Bolt Rig
                </div>
                <div className="absolute bottom-3 right-3 font-mono text-[11px] text-white bg-obsidian/85 px-2.5 py-1 rounded border border-white/15">
                  {HARDWARE_PRODUCTS.length} Featured Specs
                </div>
              </div>

              <div className="p-5 space-y-3">
                <p className="font-mono text-xs uppercase tracking-wider text-white/70">
                  Quick Department Jump
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {CATEGORIES.map((cat) => (
                    <Link
                      key={cat}
                      href={`/catalog?category=${encodeURIComponent(cat)}`}
                      className="px-3 py-2 rounded bg-obsidian border border-obsidian-border hover:border-ambervolt text-xs font-medium text-white flex items-center justify-between transition-colors"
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
      <section className="hw-reveal bg-white border-b border-steel-200 py-6">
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
              <div className="w-10 h-10 rounded bg-steel-100 border border-steel-200 flex items-center justify-center flex-shrink-0">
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
      <section className="hw-reveal py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
      <section className="hw-reveal py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FastenerCalculator />
      </section>

      {/* Authorized Brand Partners */}
      <section className="hw-reveal py-16 bg-steel-100 border-t border-steel-200 mt-8">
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
                className="p-5 rounded-md border border-steel-200 bg-white flex items-start justify-between gap-4"
              >
                <div>
                  <h3 className="font-heading font-bold text-base text-obsidian">
                    {brand.name}
                  </h3>
                  <p className="text-xs text-steel-600 mt-1">{brand.specialty}</p>
                </div>
                <span className="inline-flex items-center gap-1 font-mono text-[11px] bg-steel-100 border border-steel-200 px-2.5 py-1 rounded text-obsidian flex-shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5 text-obsidian" />
                  {brand.warranty}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
