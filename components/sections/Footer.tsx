import Link from "next/link";
import { Zap, Phone, Mail, MapPin } from "lucide-react";
import { STORE_INFO, CATEGORIES } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-obsidian text-white border-t border-obsidian-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-8 h-8 rounded bg-ambervolt text-obsidian flex items-center justify-center">
                <Zap className="w-4 h-4" />
              </span>
              <span className="font-heading font-bold text-lg">{STORE_INFO.brandName}</span>
            </div>
            <p className="text-sm text-steel-400 leading-relaxed mb-4">
              {STORE_INFO.tagline}. GST-invoiced bulk tools, structural fasteners, industrial switchgear, and site PPE.
            </p>
            <p className="font-mono text-xs text-ambervolt">{STORE_INFO.hours}</p>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-steel-400 mb-4">
              Departments
            </h3>
            <ul className="space-y-2 text-sm text-steel-200">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <Link
                    href={`/catalog?category=${encodeURIComponent(cat)}`}
                    className="hover:text-ambervolt transition-colors"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-steel-400 mb-4">
              Trade Tools
            </h3>
            <ul className="space-y-2 text-sm text-steel-200">
              <li><Link href="/catalog" className="hover:text-ambervolt">Full SKU Catalog</Link></li>
              <li><Link href="/calculator" className="hover:text-ambervolt">Fastener & Anchor Calculator</Link></li>
              <li><Link href="/trade-accounts" className="hover:text-ambervolt">30-Day Credit Accounts</Link></li>
              <li><Link href="/about" className="hover:text-ambervolt">Warehouse & Calibration Lab</Link></li>
              <li><Link href="/contact" className="hover:text-ambervolt">Request Bulk Quote</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-steel-400 mb-4">
              Dispatch Depot
            </h3>
            <ul className="space-y-3 text-sm text-steel-200">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-ambervolt flex-shrink-0 mt-0.5" />
                <span>{STORE_INFO.address}</span>
              </li>
              <li>
                <a href={`tel:${STORE_INFO.rawPhone}`} className="flex items-center gap-2.5 hover:text-ambervolt">
                  <Phone className="w-4 h-4 text-ambervolt" />
                  {STORE_INFO.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${STORE_INFO.email}`} className="flex items-center gap-2.5 hover:text-ambervolt">
                  <Mail className="w-4 h-4 text-ambervolt" />
                  {STORE_INFO.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-obsidian-border py-4 px-4 text-center font-mono text-xs text-steel-400">
        © {new Date().getFullYear()} {STORE_INFO.brandName}. Client Demo Template — Industrial Hardware Storefront.
      </div>
    </footer>
  );
}
