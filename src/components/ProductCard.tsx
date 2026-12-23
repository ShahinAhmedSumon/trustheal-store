"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Star, Truck } from "lucide-react";
import { Product } from "@/lib/types";
import { useStore } from "@/components/StoreProvider";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useStore();
  const router = useRouter();

  const handleOrderNow = () => {
    addToCart(product, 1, product.combos[0]?.label, product.price);
    router.push("/checkout");
  };

  return (
    <div className="glass-card glass-card-hover rounded-2xl p-3.5 sm:p-4 flex flex-col justify-between">
      <div>
        <Link href={`/product/${product.slug}`} className="block group">
          <div className="relative aspect-square rounded-xl bg-[#061410] overflow-hidden mb-3.5 border border-white/5">
            <span className="absolute top-2.5 left-2.5 z-10 px-2.5 py-0.5 rounded-full bg-emerald-500 text-[#071A14] text-xs font-bold">
              -{product.discountPercent}%
            </span>
            {product.freeDelivery && (
              <span className="absolute bottom-2.5 right-2.5 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#071A14]/85 text-[#E5C158] text-[11px] font-medium border border-[#E5C158]/30">
                <Truck className="w-3 h-3" /> ফ্রি ডেলিভারি
              </span>
            )}
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
          </div>
          <span className="text-[11px] text-emerald-400 font-medium">
            {product.category === "Health & Beauty"
              ? "হেলথ ও বিউটি"
              : product.category === "Jewelry"
              ? "জুয়েলারি"
              : "অন্যান্য"}
          </span>
          <h3 className="text-sm sm:text-base font-semibold text-white mt-1 line-clamp-2 min-h-[2.6rem] group-hover:text-[#E5C158] transition">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-1.5 mt-2 text-xs text-slate-400">
          <Star className="w-3.5 h-3.5 fill-[#E5C158] text-[#E5C158]" />
          <span className="text-white font-medium">{product.rating}</span>
          <span>({product.reviewCount})</span>
        </div>

        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-lg sm:text-xl font-bold text-[#E5C158]">
            ৳ {product.price}
          </span>
          <span className="text-xs text-slate-500 line-through">
            ৳ {product.regularPrice}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2 mt-4">
        <button
          onClick={() =>
            addToCart(product, 1, product.combos[0]?.label, product.price)
          }
          className="py-2 rounded-xl border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/10 text-xs font-semibold transition"
        >
          কার্টে রাখুন
        </button>
        <button
          onClick={handleOrderNow}
          className="gold-btn py-2 rounded-xl text-xs font-bold transition"
        >
          অর্ডার করুন
        </button>
      </div>
    </div>
  );
}
