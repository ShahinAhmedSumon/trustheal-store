"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Star,
  Truck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/components/StoreProvider";

export default function HomePage() {
  const { products, settings } = useStore();
  const visibleProducts = products.filter((p) => p.published);
  const heroItems = visibleProducts.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Dramatic Dark-Emerald Split Hero with 3D-style Podium */}
      <section className="hero-glow border-b border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-300 text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5 text-[#E5C158]" />
              প্রিমিয়াম ও ১০০% অরিজিনাল কালেকশন
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-white">
              প্রতিদিনের স্টাইল ও যত্নে{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E5C158] to-emerald-400">
                নতুন আভিজাত্য
              </span>
            </h1>
            <p className="text-slate-300 text-base sm:text-lg max-w-xl leading-relaxed">
              হেলথ ও বিউটি, ট্রেন্ডি জুয়েলারি এবং স্মার্ট লাইফস্টাইল পণ্য—এখন অর্ডার
              করুন ঘরে বসেই, এক টাকাও অগ্রিম ছাড়া!
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/shop"
                className="gold-btn inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm sm:text-base shadow-lg shadow-amber-500/15"
              >
                কালেকশন দেখুন <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/shop?category=Health+%26+Beauty"
                className="px-7 py-3.5 rounded-xl border border-emerald-500/35 text-emerald-300 hover:bg-emerald-500/10 font-semibold text-sm sm:text-base transition"
              >
                সেরা অফার
              </Link>
            </div>
            <div className="flex flex-wrap items-center gap-5 pt-2 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Star className="w-4 h-4 fill-[#E5C158] text-[#E5C158]" /> 4.9 (২,০০০+ রিভিউ)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-400" /> ক্যাশ অন ডেলিভারি
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#E5C158]" /> ১০০% অরিজিনাল
              </span>
            </div>
          </div>

          {/* 3D Rim-lit Podium Showcase */}
          <div className="relative flex justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-emerald-500/15 blur-3xl rounded-full" />
              <div className="relative grid grid-cols-3 gap-3 items-end">
                {heroItems.map((item, i) => (
                  <Link
                    key={item.id}
                    href={`/product/${item.slug}`}
                    className={`glass-card rounded-2xl p-2.5 text-center border border-[#E5C158]/25 hover:border-emerald-400 transition group ${
                      i === 1 ? "mb-6 scale-105 shadow-2xl shadow-emerald-950" : ""
                    }`}
                  >
                    <div className="aspect-square rounded-xl overflow-hidden bg-[#061410] mb-2">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
                      />
                    </div>
                    <p className="text-[11px] font-medium text-white truncate">
                      {item.name}
                    </p>
                    <p className="text-xs font-bold text-[#E5C158] mt-0.5">
                      ৳ {item.price}
                    </p>
                  </Link>
                ))}
              </div>
              {/* Podium base ring */}
              <div className="mt-3 h-5 rounded-full bg-gradient-to-r from-emerald-950 via-[#E5C158]/40 to-emerald-950 border border-[#E5C158]/30 shadow-[0_10px_40px_rgba(16,185,129,0.25)]" />
            </div>
          </div>
        </div>
      </section>

      {/* Categories Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 w-full">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            পছন্দের ক্যাটাগরি
          </h2>
          <Link
            href="/shop"
            className="text-sm text-[#E5C158] hover:underline inline-flex items-center gap-1"
          >
            সব পণ্য দেখুন <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            {
              title: "হেলথ ও বিউটি",
              sub: "স্কিনকেয়ার ও প্রোটেক্টিভ ক্রিম",
              href: "/shop?category=Health+%26+Beauty",
              color: "from-emerald-900/60 to-[#0D261E]",
            },
            {
              title: "জুয়েলারি",
              sub: "ঝুমকা ও এমারেল্ড সেট",
              href: "/shop?category=Jewelry",
              color: "from-amber-900/40 to-[#0D261E]",
            },
            {
              title: "স্মার্ট ও অন্যান্য",
              sub: "স্মার্টওয়াচ ও ডেইলি গ্যাজেট",
              href: "/shop?category=Others",
              color: "from-teal-900/50 to-[#0D261E]",
            },
          ].map((cat) => (
            <Link
              key={cat.title}
              href={cat.href}
              className={`rounded-2xl p-5 bg-gradient-to-br ${cat.color} border border-white/10 hover:border-[#E5C158]/50 transition flex items-center justify-between`}
            >
              <div>
                <h3 className="font-bold text-white text-base">{cat.title}</h3>
                <p className="text-xs text-slate-300 mt-0.5">{cat.sub}</p>
              </div>
              <ArrowRight className="w-5 h-5 text-[#E5C158]" />
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 w-full">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              জনপ্রিয় প্রোডাক্টসমূহ
            </h2>
            <p className="text-slate-400 text-sm mt-1">
              কার্ডে ক্লিক করে বিস্তারিত বিবরণ, FAQ ও রিভিউ দেখুন
            </p>
          </div>
          <Link
            href="/shop"
            className="hidden sm:inline-flex items-center gap-1 px-4 py-2 rounded-full border border-emerald-500/30 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/10"
          >
            সব পণ্য ({visibleProducts.length})
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Why Trust Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-6 w-full">
        <div className="glass-card rounded-3xl p-6 sm:p-10 grid md:grid-cols-2 gap-6 items-center">
          <div>
            <h2 className="text-2xl font-bold text-white">
              কেন {settings.shopName} থেকে অর্ডার করবেন?
            </h2>
            <p className="text-slate-300 text-sm mt-2">
              আমরা গ্রাহকের বিশ্বাস ও পণ্যের গুণগত মানকে সর্বোচ্চ গুরুত্ব দেই।
            </p>
          </div>
          <ul className="space-y-3 text-sm text-slate-200">
            {[
              "সারা বাংলাদেশে ক্যাশ অন ডেলিভারি—আগে পণ্য হাতে পান, পরে পেমেন্ট করুন",
              "ডেলিভারি ম্যানের সামনে পণ্য চেক করে নেওয়ার সুবিধা",
              "২৪-৪৮ ঘণ্টার মধ্যে দ্রুত কুরিয়ার (Steadfast / Pathao)",
              "সরাসরি কল বা WhatsApp-এ অর্ডার কনফার্ম ও সাপোর্ট",
            ].map((point) => (
              <li key={point} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Footer />

      {/* Mobile Sticky Call / WhatsApp Bar */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 z-30 bg-[#05120E]/95 backdrop-blur-md border-t border-emerald-500/20 p-2.5 grid grid-cols-2 gap-2">
        <a
          href={`tel:${settings.hotline.replace(/[^0-9+]/g, "")}`}
          className="flex items-center justify-center gap-2 py-2.5 rounded-xl border border-emerald-500/35 text-emerald-300 text-xs font-bold"
        >
          <Phone className="w-4 h-4" /> কল করুন
        </a>
        <a
          href={`https://wa.me/${settings.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="gold-btn flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold"
        >
          <MessageCircle className="w-4 h-4" /> WhatsApp
        </a>
      </div>
    </div>
  );
}
