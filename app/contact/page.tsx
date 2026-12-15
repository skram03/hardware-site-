import type { Metadata } from "next";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { STORE_INFO } from "@/lib/data";
import { ContactForm } from "@/components/sections/ContactForm";

export const metadata: Metadata = {
  title: "Contact & Bulk RFQ",
  description: "Send your BOQ or visit our Peenya Industrial Area hardware depot.",
};

export default function ContactPage() {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-10">
        <p className="font-mono text-xs uppercase tracking-widest text-ambervolt-700 font-semibold mb-1">
          Trade Desk & Warehouse
        </p>
        <h1 className="font-heading font-bold text-4xl text-obsidian">
          Request Bulk Hardware Pricing
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 bg-white border border-steel-200 rounded-md p-6 sm:p-8">
          <ContactForm />
        </div>

        <div className="lg:col-span-5 space-y-4">
          {[
            { icon: Phone, label: "Trade Hotline", val: STORE_INFO.phone, href: `tel:${STORE_INFO.rawPhone}` },
            { icon: Mail, label: "RFQ Email", val: STORE_INFO.email, href: `mailto:${STORE_INFO.email}` },
            { icon: MapPin, label: "Depot Address", val: STORE_INFO.address, href: null },
            { icon: Clock, label: "Counter Hours", val: STORE_INFO.hours, href: null },
          ].map(({ icon: Icon, label, val, href }) => (
            <div key={label} className="bg-white border border-steel-200 rounded-md p-5 flex items-start gap-3.5">
              <div className="w-10 h-10 rounded bg-obsidian text-ambervolt flex items-center justify-center flex-shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-steel-600">{label}</p>
                {href ? (
                  <a href={href} className="font-heading font-bold text-sm text-obsidian hover:text-ambervolt-700">
                    {val}
                  </a>
                ) : (
                  <p className="font-heading font-semibold text-sm text-obsidian">{val}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
