"use client";

import React, { Suspense, useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useStore } from "@/components/StoreProvider";

function ProductDetailContent() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const { products, reviews, addReview, addToCart, settings } = useStore();

  const product = products.find((p) => p.slug === slug) ?? products[0];
  const approvedReviews = reviews.filter(
    (r) => r.productId === product.id && r.status === "Approved"
  );

  const [selectedImage, setSelectedImage] = useState(product.image);
  const [selectedCombo, setSelectedCombo] = useState(product.combos[0]);
  const [qty, setQty] = useState(1);
  const [activeTab, setActiveTab] = useState<"details" | "usage" | "faq" | "reviews">(
    "details"
  );
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Review submission state (goes to Admin Pending)
  const [revName, setRevName] = useState("");
  const [revRating, setRevRating] = useState(5);
  const [revComment, setRevComment] = useState("");
  const [revSubmitted, setRevSubmitted] = useState(false);

  const unitPrice = selectedCombo ? selectedCombo.price : product.price;

  const handleOrderNow = () => {
    addToCart(product, qty, selectedCombo?.label, unitPrice);
    router.push("/checkout");
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revComment.trim()) return;
    addReview({
      productId: product.id,
      customerName: revName.trim(),
      rating: revRating,
      comment: revComment.trim(),
      status: "Pending",
      verified: false,
    });
    setRevName("");
    setRevComment("");
    setRevSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 w-full">
        {/* Breadcrumb */}
        <div className="text-xs text-slate-400 mb-6 flex items-center gap-2">
          <Link href="/" className="hover:text-[#E5C158]">হোম</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#E5C158]">সব পণ্য</Link>
          <span>/</span>
          <span className="text-emerald-400 truncate">{product.name}</span>
        </div>

        {/* Top 2-Column Showcase */}
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 mb-12">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-3xl overflow-hidden glass-card border border-[#E5C158]/25 bg-[#061410]">
              <span className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-emerald-500 text-[#071A14] text-xs font-bold">
                -{product.discountPercent}% ছাড়
              </span>
              <img
                src={selectedImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            {product.gallery.length > 1 && (
              <div className="flex gap-3">
                {product.gallery.map((img) => (
                  <button
                    key={img}
                    onClick={() => setSelectedImage(img)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                      selectedImage === img
                        ? "border-[#E5C158]"
                        : "border-white/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="space-y-5">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-semibold mb-2">
                {product.category === "Health & Beauty"
                  ? "হেলথ ও বিউটি"
                  : product.category === "Jewelry"
                  ? "জুয়েলারি"
                  : "অন্যান্য"}
              </span>
              <h1 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                {product.name}
              </h1>
              <div className="flex items-center gap-3 mt-2 text-sm">
                <span className="inline-flex items-center gap-1 text-[#E5C158] font-semibold">
                  <Star className="w-4 h-4 fill-[#E5C158]" /> {product.rating}
                </span>
                <span className="text-slate-400">
                  ({approvedReviews.length || product.reviewCount} রিভিউ)
                </span>
                <span className="text-emerald-400 text-xs">
                  • স্টকে আছে ({product.stock} পিস)
                </span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="text-3xl font-bold text-[#E5C158]">
                ৳ {unitPrice}
              </span>
              <span className="text-base text-slate-500 line-through">
                ৳ {product.regularPrice}
              </span>
              <span className="text-xs px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 font-semibold">
                সেভ ৳ {Math.max(0, product.regularPrice - unitPrice)}
              </span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {product.shortDesc}
            </p>

            {/* Combo Selector */}
            {product.combos.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-slate-300">
                  প্যাকেজ নির্বাচন করুন:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.combos.map((combo) => (
                    <button
                      key={combo.id}
                      onClick={() => setSelectedCombo(combo)}
                      className={`px-4 py-2.5 rounded-xl text-xs font-semibold border transition flex items-center gap-2 ${
                        selectedCombo?.id === combo.id
                          ? "bg-emerald-500/20 border-[#E5C158] text-white"
                          : "bg-white/5 border-white/10 text-slate-300 hover:border-emerald-500/40"
                      }`}
                    >
                      <span>{combo.label}</span>
                      <span className="text-[#E5C158]">৳ {combo.price}</span>
                      {combo.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-[#E5C158] text-[#071A14] text-[10px] font-bold">
                          {combo.badge}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty + Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <div className="flex items-center gap-3 glass-card rounded-xl px-3 py-2.5">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="text-slate-300 hover:text-white"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-6 text-center font-bold">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="text-slate-300 hover:text-white"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button
                onClick={handleOrderNow}
                className="gold-btn flex-1 min-w-[180px] py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-amber-500/15"
              >
                অর্ডার করুন (COD) — ৳ {unitPrice * qty}
              </button>
              <button
                onClick={() =>
                  addToCart(product, qty, selectedCombo?.label, unitPrice)
                }
                className="px-5 py-3.5 rounded-xl border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 font-semibold text-sm transition"
              >
                কার্টে রাখুন
              </button>
            </div>

            {/* Direct Call / WhatsApp */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <a
                href={`tel:${settings.hotline.replace(/[^0-9+]/g, "")}`}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl glass-card hover:border-emerald-400 text-emerald-300 text-xs font-semibold transition"
              >
                <Phone className="w-4 h-4" /> কল করুন: {settings.hotline}
              </a>
              <a
                href={`https://wa.me/${settings.whatsapp}?text=${encodeURIComponent(
                  `আমি "${product.name}" অর্ডার করতে চাই।`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl glass-card hover:border-[#E5C158] text-[#E5C158] text-xs font-semibold transition"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp এ অর্ডার
              </a>
            </div>

            {/* Delivery Badges */}
            <div className="glass-card rounded-2xl p-4 flex flex-wrap gap-4 text-xs text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-emerald-400" />
                ঢাকায় ৳{settings.dhakaCharge} • ঢাকার বাইরে ৳{settings.outsideDhakaCharge}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#E5C158]" />
                পণ্য হাতে পেয়ে মূল্য পরিশোধ
              </span>
            </div>
          </div>
        </div>

        {/* 4 Interactive Tabs: Details | Usage | FAQ | Admin-Controlled Reviews */}
        <div className="glass-card rounded-3xl p-5 sm:p-8">
          <div className="flex flex-wrap gap-2 border-b border-white/10 pb-4 mb-6">
            {[
              { key: "details", label: "বিস্তারিত বিবরণ" },
              { key: "usage", label: "ব্যবহারের নিয়ম" },
              { key: "faq", label: `প্রশ্নোত্তর (FAQ)` },
              {
                key: "reviews",
                label: `কাস্টমার রিভিউ (${approvedReviews.length})`,
              },
            ].map((t) => (
              <button
                key={t.key}
                onClick={() =>
                  setActiveTab(t.key as "details" | "usage" | "faq" | "reviews")
                }
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition ${
                  activeTab === t.key
                    ? "gold-btn"
                    : "bg-white/5 text-slate-300 hover:bg-white/10"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === "details" && (
            <ul className="space-y-3 text-sm text-slate-200">
              {product.details.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          )}

          {activeTab === "usage" && (
            <ol className="space-y-3 text-sm text-slate-200">
              {product.usageSteps.map((step, i) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-emerald-500/20 text-[#E5C158] text-xs font-bold flex items-center justify-center shrink-0">
                    {i + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          )}

          {activeTab === "faq" && (
            <div className="space-y-3">
              {product.faqs.map((faq, idx) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-[#071A14]/60 overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full px-5 py-4 flex items-center justify-between text-left text-sm font-semibold text-white"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#E5C158] transition ${
                        openFaq === idx ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-5 pb-4 text-sm text-slate-300 leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Approved Reviews List */}
              <div className="space-y-4">
                <h3 className="font-bold text-white text-base">
                  ভেরিফাইড রিভিউ (Admin Approved)
                </h3>
                {approvedReviews.length === 0 ? (
                  <p className="text-sm text-slate-400">
                    এখনো কোনো রিভিউ পাবলিশ করা হয়নি।
                  </p>
                ) : (
                  approvedReviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="p-4 rounded-2xl bg-[#071A14]/80 border border-white/10 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-white text-sm">
                          {rev.customerName}
                        </span>
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-medium">
                          ভেরিফাইড ক্রেতা
                        </span>
                      </div>
                      <div className="flex gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="w-3.5 h-3.5 fill-[#E5C158] text-[#E5C158]"
                          />
                        ))}
                      </div>
                      <p className="text-sm text-slate-300">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

              {/* Submit Review Form (Goes to Admin Pending) */}
              <div className="p-5 rounded-2xl bg-[#071A14]/80 border border-emerald-500/20">
                <h3 className="font-bold text-white text-base mb-1">
                  আপনার রিভিউ লিখুন
                </h3>
                <p className="text-xs text-slate-400 mb-4">
                  অ্যাডমিন যাচাই করে অনুমোদন দেওয়ার পর রিভিউটি প্রকাশিত হবে।
                </p>
                {revSubmitted ? (
                  <div className="p-4 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-sm">
                    ধন্যবাদ! আপনার রিভিউটি জমা হয়েছে—অ্যাডমিন অ্যাপ্রুভ করলেই এখানে দেখা যাবে।
                  </div>
                ) : (
                  <form onSubmit={handleSubmitReview} className="space-y-3">
                    <input
                      type="text"
                      required
                      value={revName}
                      onChange={(e) => setRevName(e.target.value)}
                      placeholder="আপনার নাম"
                      className="w-full bg-[#0D261E] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                    />
                    <select
                      value={revRating}
                      onChange={(e) => setRevRating(Number(e.target.value))}
                      className="w-full bg-[#0D261E] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                    >
                      <option value={5}>★★★★★ (৫ স্টার)</option>
                      <option value={4}>★★★★☆ (৪ স্টার)</option>
                      <option value={3}>★★★☆☆ (৩ স্টার)</option>
                    </select>
                    <textarea
                      required
                      rows={3}
                      value={revComment}
                      onChange={(e) => setRevComment(e.target.value)}
                      placeholder="পণ্যটি সম্পর্কে আপনার মতামত লিখুন..."
                      className="w-full bg-[#0D261E] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                    />
                    <button
                      type="submit"
                      className="gold-btn w-full py-2.5 rounded-xl font-bold text-sm"
                    >
                      রিভিউ জমা দিন
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default function SingleProductPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-slate-400">লোড হচ্ছে...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
