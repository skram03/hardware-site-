import type { Metadata } from "next";
import { FastenerCalculator } from "@/components/sections/FastenerCalculator";

export const metadata: Metadata = {
  title: "Fastener & Anchor Spec Calculator",
  description: "Calculate anchor counts, drill bit diameters, and tightening torque by substrate.",
};

const BOLT_GRADE_SPECS = [
  { grade: "Grade 4.6", tensile: "400 MPa", yield: "240 MPa", useCase: "Light framing, non-structural brackets" },
  { grade: "Grade 8.8", tensile: "800 MPa", yield: "640 MPa", useCase: "Structural steel beams, baseplates, machinery" },
  { grade: "Grade 10.9", tensile: "1,040 MPa", yield: "940 MPa", useCase: "High-shear trusses, crane rails, heavy torque" },
  { grade: "AISI 304 (A2-70)", tensile: "700 MPa", yield: "450 MPa", useCase: "Exterior facades, wet zones, chemical exposure" },
];

export default function CalculatorPage() {
  return (
    <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-ambervolt-700 font-semibold mb-1">
          Engineering Utility
        </p>
        <h1 className="font-heading font-bold text-4xl text-obsidian">
          Fastener & Anchor Load Estimator
        </h1>
        <p className="text-steel-600 mt-2 max-w-2xl text-sm sm:text-base">
          Estimate pack quantities with a 10% site spare buffer, verify drill diameters, and add
          matching anchor boxes directly to your quote.
        </p>
      </div>

      <FastenerCalculator />

      <div className="bg-white border border-steel-200 rounded-md overflow-hidden">
        <div className="px-6 py-4 border-b border-steel-200 bg-steel-50">
          <h2 className="font-heading font-bold text-lg text-obsidian">
            Structural Bolt & Stainless Grade Reference
          </h2>
        </div>
        <div
          tabIndex={0}
          role="region"
          aria-label="Structural Bolt Grade Reference Table"
          className="bolt-table-wrap p-4 sm:p-0"
        >
          <table className="bolt-table w-full text-left text-sm border-collapse">
            <thead className="bg-obsidian text-white font-mono text-xs uppercase">
              <tr>
                <th className="px-6 py-3">Property Class</th>
                <th className="px-6 py-3">Min Tensile</th>
                <th className="px-6 py-3">Yield Strength</th>
                <th className="px-6 py-3">Typical Site Application</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-steel-200">
              {BOLT_GRADE_SPECS.map((row) => (
                <tr key={row.grade} className="hover:bg-steel-50">
                  <th className="px-6 py-3.5 font-mono font-bold text-obsidian">{row.grade}</th>
                  <td data-label="Min Tensile" className="px-6 py-3.5 font-mono text-steel-800">{row.tensile}</td>
                  <td data-label="Yield Strength" className="px-6 py-3.5 font-mono text-steel-800">{row.yield}</td>
                  <td data-label="Application" className="px-6 py-3.5 text-steel-600">{row.useCase}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
