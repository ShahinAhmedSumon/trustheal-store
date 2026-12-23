"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Menu, Search, ShoppingBag, User, X, Phone } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export function Navbar() {
  const { settings, cartCount, setIsCartOpen } = useStore();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/shop?q=${encodeURIComponent(query.trim())}`);
      setSearchOpen(false);
    }
  };

  return (
    <>
      {/* Top Announcement Bar */}
      <div className="bg-[#05120E] border-b border-emerald-500/15 py-2 px-4 text-center text-xs text-emerald-300">
        <span>{settings.announcement}</span>
        <span className="hidden sm:inline mx-2 text-emerald-700">|</span>
        <a
          href={`tel:${settings.hotline.replace(/[^0-9+]/g, "")}`}
          className="hidden sm:inline-flex items-center gap-1 font-semibold text-[#E5C158] hover:underline"
        >
          <Phone className="w-3 h-3" /> হটলাইন: {settings.hotline}
        </a>
      </div>

      {/* Main Header: Left Menu -> Center Logo -> Right Icons */}
      <header className="sticky top-0 z-40 bg-[#071A14]/88 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 grid grid-cols-3 items-center">
          {/* Left: Navigation Menu */}
          <div className="flex items-center gap-5">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-white/5"
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-slate-300">
              <Link href="/" className="hover:text-[#E5C158] transition whitespace-nowrap">
                হোম
              </Link>
              <Link href="/shop" className="hover:text-[#E5C158] transition whitespace-nowrap">
                সব পণ্য
              </Link>
              <Link
                href="/shop?category=Health+%26+Beauty"
                className="hover:text-[#E5C158] transition whitespace-nowrap"
              >
                হেলথ ও বিউটি
              </Link>
              <Link
                href="/shop?category=Jewelry"
                className="hover:text-[#E5C158] transition whitespace-nowrap"
              >
                জুয়েলারি
              </Link>
              <Link
                href="/shop?category=Others"
                className="hover:text-[#E5C158] transition whitespace-nowrap"
              >
                অন্যান্য
              </Link>
            </nav>
          </div>

          {/* Center: Wordmark Logo */}
          <div className="flex justify-center">
            <Link
              href="/"
              className="text-xl sm:text-2xl font-bold tracking-[0.16em] text-white flex items-center gap-2"
            >
              <span className="w-2.5 h-2.5 rounded-full bg-[#E5C158] shadow-[0_0_12px_rgba(229,193,88,0.8)]" />
              <span>{settings.shopName}</span>
            </Link>
          </div>

          {/* Right: Search, Admin/Account, Cart */}
          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-full text-slate-300 hover:text-white hover:bg-white/5 transition"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <Link
              href="/admin"
              className="p-2 rounded-full text-slate-300 hover:text-[#E5C158] hover:bg-white/5 transition"
              title="Admin Panel"
            >
              <User className="w-5 h-5" />
            </Link>
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/25 transition text-sm font-medium"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">কার্ট</span>
              <span className="bg-[#E5C158] text-[#071A14] text-xs font-bold px-1.5 py-0.5 rounded-full min-w-[20px] text-center">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Inline Search Bar */}
        {searchOpen && (
          <div className="border-t border-white/10 bg-[#0A2019] px-4 py-3">
            <form onSubmit={handleSearch} className="max-w-xl mx-auto flex gap-2">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="পণ্য খুঁজুন (যেমন: ক্রিম, ঝুমকা, স্মার্টওয়াচ)..."
                className="flex-1 bg-[#071A14] border border-emerald-500/30 rounded-xl px-4 py-2 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-[#E5C158]"
              />
              <button
                type="submit"
                className="gold-btn px-5 py-2 rounded-xl text-sm font-bold"
              >
                খুঁজুন
              </button>
            </form>
          </div>
        )}

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-white/10 bg-[#0A2019] px-4 py-4 space-y-2 text-sm">
            {[
              { href: "/", label: "হোম" },
              { href: "/shop", label: "সব পণ্য (All Products)" },
              { href: "/shop?category=Health+%26+Beauty", label: "হেলথ ও বিউটি" },
              { href: "/shop?category=Jewelry", label: "জুয়েলারি" },
              { href: "/shop?category=Others", label: "অন্যান্য" },
              { href: "/admin", label: "অ্যাডমিন প্যানেল" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-slate-200 hover:bg-emerald-500/10 hover:text-[#E5C158]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </header>
    </>
  );
}
