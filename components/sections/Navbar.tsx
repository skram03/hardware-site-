"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import { Search, ShoppingBag, Menu, X, Phone, Zap } from "lucide-react";
import { STORE_INFO } from "@/lib/data";
import { useQuote } from "@/components/providers/QuoteProvider";
import { cn } from "@/lib/utils";

const LINKS = [
  { label: "Overview", href: "/" },
  { label: "Catalog", href: "/catalog" },
  { label: "Spec Calculator", href: "/calculator" },
  { label: "Trade Accounts", href: "/trade-accounts" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { totalItems, setDrawerOpen } = useQuote();
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    router.push(q ? `/catalog?q=${encodeURIComponent(q)}` : "/catalog");
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-steel-200 text-obsidian">
      {/* Slim Gunmetal Dispatch Strip */}
      <div className="bg-obsidian text-white text-xs font-mono py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-volt" aria-hidden="true" />
            {STORE_INFO.dispatchCutoff}
          </span>
          <a href={`tel:${STORE_INFO.rawPhone}`} className="inline-flex items-center gap-1 text-steel-200 hover:text-volt">
            <Phone className="w-3 h-3 text-volt" /> Trade Desk: {STORE_INFO.phone}
          </a>
        </div>
      </div>

      {/* Crisp White Command Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <span className="w-9 h-9 rounded-md bg-obsidian text-volt flex items-center justify-center shadow-sm">
            <Zap className="w-5 h-5" />
          </span>
          <div>
            <span className="font-heading font-bold text-base tracking-tight text-obsidian block leading-none">
              {STORE_INFO.brandName}
            </span>
            <span className="font-mono text-[10px] text-steel-600 tracking-wider uppercase">
              Hardware & Trade
            </span>
          </div>
        </Link>

        {/* Desktop quick search */}
        <search className="hidden md:block flex-1 max-w-sm">
          <form onSubmit={handleSearch} className="relative">
            <label htmlFor="header-sku-search" className="sr-only">
              Search SKU or tool name
            </label>
            <input
              id="header-sku-search"
              type="search"
              placeholder="Search SKU, Bosch, M12 anchor, MCCB..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-9 pl-9 pr-3 rounded-md bg-steel-50 border border-steel-200 text-sm text-obsidian placeholder:text-steel-400 focus:outline-none focus:border-ambervolt focus:bg-white"
            />
            <Search className="w-4 h-4 text-steel-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>
        </search>

        {/* Primary nav */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {LINKS.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "px-3 py-2 text-sm font-semibold relative transition-colors whitespace-nowrap",
                  active ? "text-ambervolt" : "text-steel-600 hover:text-obsidian"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 bg-ambervolt rounded-full" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 h-10 px-3.5 rounded-md bg-ambervolt hover:bg-ambervolt-600 text-white text-sm font-heading font-semibold shadow-sm transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Quote List</span>
            <span className="font-mono text-xs bg-white/20 text-white font-bold px-1.5 py-0.5 rounded">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded-md border border-steel-200 text-obsidian hover:bg-steel-100"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-steel-200 bg-white px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="search"
              placeholder="Search SKU or tool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded-md bg-steel-50 border border-steel-200 text-sm text-obsidian"
            />
            <Search className="w-4 h-4 text-steel-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>
          <nav aria-label="Mobile Primary" className="grid grid-cols-2 gap-2">
            {LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3 py-2.5 rounded-md text-sm font-semibold border text-center",
                    active
                      ? "bg-ambervolt text-white border-ambervolt"
                      : "bg-steel-50 border-steel-200 text-obsidian"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
