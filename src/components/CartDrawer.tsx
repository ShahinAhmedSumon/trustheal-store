"use client";

import React from "react";
import Link from "next/link";
import { Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQty,
    cartSubtotal,
    settings,
  } = useStore();

  if (!isCartOpen) return null;

  const remainingForFree = Math.max(0, settings.freeDeliveryMin - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / settings.freeDeliveryMin) * 100);

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={() => setIsCartOpen(false)}
      />
      <div className="relative w-full max-w-md bg-[#0A2019] border-l border-emerald-500/20 h-full flex flex-col shadow-2xl">
        <div className="p-5 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-white font-bold text-lg">
            <ShoppingBag className="w-5 h-5 text-[#E5C158]" />
            আপনার কার্ট
          </div>
          <button
            onClick={() => setIsCartOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Delivery Progress */}
        <div className="px-5 py-3 bg-emerald-950/60 border-b border-emerald-500/15">
          <div className="flex items-center gap-2 text-xs text-emerald-300 mb-1.5">
            <Truck className="w-4 h-4" />
            {remainingForFree === 0 ? (
              <span className="font-semibold text-[#E5C158]">
                অভিনন্দন! আপনি ফ্রি ডেলিভারি পেয়েছেন
              </span>
            ) : (
              <span>
                আরও <strong>৳ {remainingForFree}</strong> অর্ডার করলে{" "}
                <strong>ফ্রি ডেলিভারি</strong>
              </span>
            )}
          </div>
          <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-[#E5C158] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-16 text-slate-400">
              <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">আপনার কার্ট এখন খালি।</p>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div
                key={`${item.product.id}-${idx}`}
                className="flex gap-3 p-3 rounded-xl bg-[#071A14] border border-white/10"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-16 h-16 rounded-lg object-cover bg-white/5"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-medium text-white truncate">
                    {item.product.name}
                  </h4>
                  {item.comboLabel && (
                    <span className="text-[11px] text-emerald-400">
                      {item.comboLabel}
                    </span>
                  )}
                  <p className="text-sm font-bold text-[#E5C158] mt-0.5">
                    ৳ {item.unitPrice * item.qty}
                  </p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-2 bg-white/5 rounded-lg px-1.5 py-0.5">
                      <button
                        onClick={() => updateCartQty(idx, item.qty - 1)}
                        className="p-0.5 text-slate-300 hover:text-white"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-semibold w-4 text-center">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => updateCartQty(idx, item.qty + 1)}
                        className="p-0.5 text-slate-300 hover:text-white"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(idx)}
                      className="text-rose-400 hover:text-rose-300 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-white/10 bg-[#071A14] space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-400">সাবটোটাল</span>
              <span className="text-lg font-bold text-[#E5C158]">
                ৳ {cartSubtotal}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setIsCartOpen(false)}
              className="gold-btn block w-full text-center py-3 rounded-xl font-bold text-sm"
            >
              ক্যাশ অন ডেলিভারিতে অর্ডার করুন →
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
