import type { Metadata } from "next";
import { SafeImage } from "@/components/ui/SafeImage";
import { Wrench, ShieldCheck, Truck } from "lucide-react";

export const metadata: Metadata = {
  title: "About Forge & Volt",
  description: "Inside our 18,000 sq.ft Peenya industrial hardware depot and calibration workshop.",
};

export default function AboutPage() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-ambervolt-700 font-semibold mb-2">
            Since 2011 · Peenya Phase II
          </p>
          <h1 className="font-heading font-bold text-4xl sm:text-5xl text-obsidian mb-5">
            Built for Contractors Who Cannot Afford Downtime.
          </h1>
          <p className="text-steel-600 leading-relaxed mb-4">
            Forge & Volt operates an 18,000 sq.ft automated rack depot in Bengaluru stocked with
            certified fasteners, power tools, switchgear, and industrial valves.
          </p>
          <p className="text-steel-600 leading-relaxed">
            Every torque wrench and electrical tester leaves our counter with documented calibration
            traceability, and our dedicated 1.5-ton pickup fleet guarantees rapid site replenishment.
          </p>
        </div>
        <div className="relative h-80 rounded-md overflow-hidden border border-steel-200">
          <SafeImage
            src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=1000&q=80"
            alt="Industrial hardware inspection bench"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { icon: Wrench, title: "In-House Tool Repair Bay", desc: "48-hour turnaround on armature, carbon brush, and chuck servicing." },
          { icon: ShieldCheck, title: "Batch-Tracked Fasteners", desc: "Full DIN / ISO mill test reports on Grade 8.8, 10.9, and SS304 lots." },
          { icon: Truck, title: "Live Dispatch Counter", desc: "Dedicated express pickup lane for site supervisors at Gate 2." },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="bg-white border border-steel-200 rounded-md p-6">
            <Icon className="w-6 h-6 text-ambervolt-600 mb-3" />
            <h2 className="font-heading font-bold text-lg text-obsidian mb-1">{title}</h2>
            <p className="text-sm text-steel-600">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
