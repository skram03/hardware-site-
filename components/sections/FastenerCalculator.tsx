"use client";

import { useState } from "react";
import { Calculator, Plus, Check } from "lucide-react";
import { HARDWARE_PRODUCTS } from "@/lib/data";
import { useQuote } from "@/components/providers/QuoteProvider";
import { formatINR } from "@/lib/utils";

type Substrate = "concrete" | "brick" | "steel" | "timber";

const SUBSTRATE_CONFIG: Record<
  Substrate,
  {
    label: string;
    anchorType: string;
    drillBit: string;
    torqueNm: string;
    loadPerPointKn: number;
    recommendedSkuId: string;
  }
> = {
  concrete: {
    label: "Reinforced Concrete (M25+)",
    anchorType: "SS304 Wedge Expansion Anchor M12",
    drillBit: "12 mm SDS-Plus Carbide",
    torqueNm: "60 Nm",
    loadPerPointKn: 8.5,
    recommendedSkuId: "fv-wedge-anchor",
  },
  brick: {
    label: "Solid Clay / Concrete Block",
    anchorType: "Nylon Sleeve + Heavy Coach Bolt",
    drillBit: "10 mm Masonry (Rotary Only)",
    torqueNm: "28 Nm",
    loadPerPointKn: 3.2,
    recommendedSkuId: "fv-wedge-anchor",
  },
  steel: {
    label: "Structural Steel I-Beam / Plate",
    anchorType: "Grade 8.8 Hot-Dip Galv Hex Bolt M16",
    drillBit: "17.5 mm HSS-Co Cobalt",
    torqueNm: "145 Nm",
    loadPerPointKn: 18.0,
    recommendedSkuId: "fv-ht-hex-bolt",
  },
  timber: {
    label: "Hardwood Framing / Battens",
    anchorType: "Grade 8.8 Flange Bolt + Washer",
    drillBit: "10 mm Brad Point",
    torqueNm: "35 Nm",
    loadPerPointKn: 4.5,
    recommendedSkuId: "fv-ht-hex-bolt",
  },
};

export function FastenerCalculator() {
  const [substrate, setSubstrate] = useState<Substrate>("concrete");
  const [runMeters, setRunMeters] = useState(24);
  const [spacingCm, setSpacingCm] = useState(40);
  const [rows, setRows] = useState(2);
  const [added, setAdded] = useState(false);

  const { addItem, setDrawerOpen } = useQuote();

  const spec = SUBSTRATE_CONFIG[substrate];
  const pointsPerRow = Math.ceil((runMeters * 100) / Math.max(10, spacingCm)) + 1;
  const totalAnchors = pointsPerRow * Math.max(1, rows);
  const wasteAdjusted = Math.ceil(totalAnchors * 1.1); // 10% site spare margin
  const matchedProduct =
    HARDWARE_PRODUCTS.find((p) => p.id === spec.recommendedSkuId) || HARDWARE_PRODUCTS[2];
  const packUnitsNeeded = Math.max(1, Math.ceil(wasteAdjusted / 25));

  const handleAddCalculated = () => {
    addItem(matchedProduct, packUnitsNeeded);
    setAdded(true);
    setDrawerOpen(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="rounded-md border border-obsidian-border bg-obsidian text-white overflow-hidden shadow-xl">
      <div className="px-6 py-4 border-b border-obsidian-border bg-obsidian-light flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="w-8 h-8 rounded bg-ambervolt text-obsidian flex items-center justify-center">
            <Calculator className="w-4 h-4" />
          </span>
          <div>
            <h2 className="font-heading font-bold text-lg leading-none">
              Fastener & Anchor Spec Estimator
            </h2>
            <p className="font-mono text-[11px] text-steel-400 mt-1">
              Includes 10% site-wastage buffer & matching drill/torque spec
            </p>
          </div>
        </div>
        <span className="font-mono text-xs text-ambervolt border border-ambervolt/40 px-2.5 py-1 rounded">
          LIVE ENGINEERING TOOL
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Controls */}
        <div className="lg:col-span-7 p-6 space-y-5 border-b lg:border-b-0 lg:border-r border-obsidian-border">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-steel-400 mb-2">
              1. Base Substrate Material
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(Object.keys(SUBSTRATE_CONFIG) as Substrate[]).map((key) => {
                const active = substrate === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setSubstrate(key)}
                    className={`px-3.5 py-2.5 rounded text-left text-sm font-medium border transition-colors ${
                      active
                        ? "bg-ambervolt text-obsidian border-ambervolt font-bold"
                        : "bg-obsidian-light text-steel-200 border-obsidian-border hover:border-steel-400"
                    }`}
                  >
                    {SUBSTRATE_CONFIG[key].label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="calc-run" className="block font-mono text-xs text-steel-400 mb-1.5">
                Total Run (Meters)
              </label>
              <input
                id="calc-run"
                type="number"
                min={1}
                max={2000}
                value={runMeters}
                onChange={(e) => setRunMeters(Math.max(1, Number(e.target.value) || 1))}
                className="w-full h-11 px-3 rounded bg-obsidian-light border border-obsidian-border font-mono text-sm text-white focus:outline-none focus:border-ambervolt"
              />
            </div>

            <div>
              <label htmlFor="calc-spacing" className="block font-mono text-xs text-steel-400 mb-1.5">
                Center Spacing (cm)
              </label>
              <input
                id="calc-spacing"
                type="number"
                min={10}
                max={300}
                value={spacingCm}
                onChange={(e) => setSpacingCm(Math.max(10, Number(e.target.value) || 10))}
                className="w-full h-11 px-3 rounded bg-obsidian-light border border-obsidian-border font-mono text-sm text-white focus:outline-none focus:border-ambervolt"
              />
            </div>

            <div>
              <label htmlFor="calc-rows" className="block font-mono text-xs text-steel-400 mb-1.5">
                Parallel Lines / Rows
              </label>
              <input
                id="calc-rows"
                type="number"
                min={1}
                max={20}
                value={rows}
                onChange={(e) => setRows(Math.max(1, Number(e.target.value) || 1))}
                className="w-full h-11 px-3 rounded bg-obsidian-light border border-obsidian-border font-mono text-sm text-white focus:outline-none focus:border-ambervolt"
              />
            </div>
          </div>
        </div>

        {/* Live Output */}
        <div className="lg:col-span-5 p-6 bg-obsidian-light flex flex-col justify-between space-y-5">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-ambervolt mb-3">
              Recommended Specification
            </p>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 rounded bg-obsidian border border-obsidian-border">
                <p className="font-mono text-[11px] text-steel-400">Net + 10% Buffer</p>
                <p className="font-mono text-2xl font-bold text-white mt-0.5">
                  {wasteAdjusted} <span className="text-xs font-normal text-steel-400">pcs</span>
                </p>
              </div>
              <div className="p-3 rounded bg-obsidian border border-obsidian-border">
                <p className="font-mono text-[11px] text-steel-400">Boxes Needed</p>
                <p className="font-mono text-2xl font-bold text-ambervolt mt-0.5">
                  {packUnitsNeeded}{" "}
                  <span className="text-xs font-normal text-steel-400">packs</span>
                </p>
              </div>
            </div>

            <dl className="space-y-2 text-xs border-t border-obsidian-border pt-3">
              <div className="flex justify-between gap-2">
                <dt className="text-steel-400">Anchor Spec</dt>
                <dd className="font-mono text-white text-right">{spec.anchorType}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-steel-400">Drill Bit</dt>
                <dd className="font-mono text-white text-right">{spec.drillBit}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-steel-400">Tightening Torque</dt>
                <dd className="font-mono text-ambervolt text-right">{spec.torqueNm}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-steel-400">Safe Working Load</dt>
                <dd className="font-mono text-white text-right">
                  {spec.loadPerPointKn} kN / point
                </dd>
              </div>
            </dl>
          </div>

          <button
            type="button"
            onClick={handleAddCalculated}
            className="w-full h-11 rounded bg-ambervolt hover:bg-ambervolt-600 text-obsidian font-heading font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
          >
            {added ? (
              <>
                <Check className="w-4 h-4" /> Added {packUnitsNeeded} Packs to Quote
              </>
            ) : (
              <>
                <Plus className="w-4 h-4" /> Add {packUnitsNeeded} Packs ({formatINR(matchedProduct.price * packUnitsNeeded)})
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
