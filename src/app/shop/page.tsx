"use client";

import React, { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";

function ShopContent() {
  const { products } = useStore();
  const params = useSearchParams();
  const initialCategory = params.get("category") || "All";
  const initialQuery = params.get("q") || "";

  const [category, setCategory] = useState(initialCategory);
  const [search, setSearch] = useState(initialQuery);
  const [sortBy, setSortBy] = useState("default");
  const [freeOnly, setFreeOnly] = useState(false);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.published);
    if (category !== "All") list = list.filter((p) => p.category === category);
    if (freeOnly) list = list.filter((p) => p.freeDelivery);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (sortBy === "low") list = [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "high") list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [products, category, search, sortBy, freeOnly]);

  const categories = [
    { key: "All", label: "সব পণ্য" },
    { key: "Health & Beauty", label: "হেলথ ও বিউটি" },
    { key: "Jewelry", label: "জুয়েলারি" },
    { key: "Others", label: "অন্যান্য" },
  ];

  return (
    <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-white">
          সব পণ্য (All Products)
        </h1>
        <p className="text-slate-400 text-sm mt-1">
          মোট {filtered.length}টি পণ্য পাওয়া গেছে
        </p>
      </div>

      {/* Filters */}
      <div className="glass-card rounded-2xl p-4 mb-8 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition ${
                category === c.key
                  ? "gold-btn"
                  : "bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {c.label}
            </button>
          ))}
          <button
            onClick={() => setFreeOnly(!freeOnly)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold border transition ${
              freeOnly
                ? "bg-emerald-500/20 border-emerald-400 text-emerald-300"
                : "border-white/10 text-slate-300 hover:bg-white/5"
            }`}
          >
            ফ্রি ডেলিভারি
          </button>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="সার্চ করুন..."
              className="w-full bg-[#071A14] border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:border-[#E5C158]"
            />
          </div>
          <div className="flex items-center gap-2 bg-[#071A14] border border-white/10 rounded-xl px-3 py-2">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E5C158]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-xs text-white focus:outline-none"
            >
              <option value="default" className="bg-[#071A14]">ডিফল্ট সর্টিং</option>
              <option value="low" className="bg-[#071A14]">কম দাম থেকে বেশি</option>
              <option value="high" className="bg-[#071A14]">বেশি দাম থেকে কম</option>
            </select>
          </div>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center text-slate-400">
          কোনো পণ্য পাওয়া যায়নি। অন্য ক্যাটাগরি বা কিওয়ার্ড দিয়ে চেষ্টা করুন।
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function ShopPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <Suspense fallback={<div className="p-12 text-center text-slate-400">লোড হচ্ছে...</div>}>
        <ShopContent />
      </Suspense>
      <Footer />
    </div>
  );
}
