import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, FileCheck2, CreditCard, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "Trade Credit Accounts",
  description: "30-day B2B GST credit terms, consolidated site billing, and dedicated account managers.",
};

const TIERS = [
  {
    name: "Site Contractor",
    spend: "₹1L – ₹5L / month",
    discount: "Flat 6% off MRP",
    perks: ["15-day GST credit line", "Same-day Peenya pickup", "WhatsApp order desk"],
  },
  {
    name: "MEP & Civil Enterprise",
    spend: "₹5L – ₹25L / month",
    discount: "8% – 12% Volume Rebate",
    perks: ["30-day open credit line", "Dedicated site runner vehicle", "Pull-test & calibration certs"],
  },
  {
    name: "OEM & Turnkey EPC",
    spend: "₹25L+ / month",
    discount: "Custom Rate Contract",
    perks: ["45-day net credit terms", "Reserved safety-stock allocation", "On-site consignment tool crib"],
  },
];

export default function TradeAccountsPage() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="bg-obsidian text-white rounded-md p-8 sm:p-12 border border-obsidian-border">
        <p className="font-mono text-xs uppercase tracking-widest text-ambervolt mb-2">
          B2B Procurement Desk
        </p>
        <h1 className="font-heading font-bold text-4xl sm:text-5xl mb-4">
          30-Day Trade Credit & Rate Contracts
        </h1>
        <p className="text-steel-200 max-w-2xl text-base leading-relaxed mb-6">
          Lock in annual fastener, cable, and power-tool pricing across all active sites with
          consolidated monthly GST invoicing.
        </p>
        <div className="flex flex-wrap gap-6 text-sm text-steel-200">
          <span className="inline-flex items-center gap-2"><CreditCard className="w-4 h-4 text-ambervolt" /> Net-30 Terms</span>
          <span className="inline-flex items-center gap-2"><FileCheck2 className="w-4 h-4 text-ambervolt" /> E-Way Bill & GST Ready</span>
          <span className="inline-flex items-center gap-2"><Truck className="w-4 h-4 text-ambervolt" /> Multi-Site Drop-offs</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {TIERS.map((tier) => (
          <div key={tier.name} className="bg-white border border-steel-200 rounded-md p-6 flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs text-ambervolt-700 font-semibold uppercase">{tier.spend}</p>
              <h2 className="font-heading font-bold text-2xl text-obsidian mt-1">{tier.name}</h2>
              <p className="font-mono text-lg font-bold text-obsidian mt-3 pb-4 border-b border-steel-100">
                {tier.discount}
              </p>
              <ul className="space-y-2.5 my-5 text-sm text-steel-600">
                {tier.perks.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
            <Link
              href="/contact"
              className="h-11 rounded bg-obsidian hover:bg-obsidian-light text-white font-heading font-bold text-sm inline-flex items-center justify-center transition-colors"
            >
              Apply for Trade Line
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
