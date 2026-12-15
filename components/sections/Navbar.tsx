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
    <header className="sticky top-0 z-40 bg-obsidian text-white border-b border-obsidian-border">
      {/* Top trade dispatch bar */}
      <div className="bg-ambervolt text-obsidian text-xs font-mono font-semibold py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span>⚡ {STORE_INFO.dispatchCutoff}</span>
          <a href={`tel:${STORE_INFO.rawPhone}`} className="inline-flex items-center gap-1 hover:underline">
            <Phone className="w-3 h-3" /> Trade Desk: {STORE_INFO.phone}
          </a>
        </div>
      </div>

      {/* Main command header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 flex-shrink-0">
          <span className="w-9 h-9 rounded bg-ambervolt text-obsidian flex items-center justify-center font-black">
            <Zap className="w-5 h-5" />
          </span>
          <div>
            <span className="font-heading font-bold text-base tracking-tight block leading-none">
              {STORE_INFO.brandName}
            </span>
            <span className="font-mono text-[10px] text-steel-400 tracking-wider uppercase">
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
              className="w-full h-9 pl-9 pr-3 rounded bg-obsidian-light border border-obsidian-border text-sm text-white placeholder:text-steel-400 focus:outline-none focus:border-ambervolt"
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
                  "px-3 py-2 text-sm font-medium relative transition-colors whitespace-nowrap",
                  active ? "text-ambervolt" : "text-steel-200 hover:text-white"
                )}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-3 bottom-0 h-0.5 bg-ambervolt" aria-hidden="true" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="inline-flex items-center gap-2 h-10 px-3.5 rounded bg-obsidian-surface hover:bg-obsidian-border border border-obsidian-border text-sm font-heading font-semibold transition-colors"
          >
            <ShoppingBag className="w-4 h-4 text-ambervolt" />
            <span className="hidden sm:inline">Quote List</span>
            <span className="font-mono text-xs bg-ambervolt text-obsidian font-bold px-1.5 py-0.5 rounded">
              {totalItems}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 rounded border border-obsidian-border text-steel-200 hover:text-white"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-obsidian-border bg-obsidian-light px-4 py-4 space-y-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="search"
              placeholder="Search SKU or tool..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-10 pl-9 pr-3 rounded bg-obsidian border border-obsidian-border text-sm text-white"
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
                    "px-3 py-2.5 rounded text-sm font-medium border",
                    active
                      ? "bg-ambervolt text-obsidian border-ambervolt font-bold"
                      : "border-obsidian-border text-steel-200"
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
