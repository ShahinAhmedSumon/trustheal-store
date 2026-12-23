"use client";

import React, { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useStore } from "@/components/StoreProvider";

export default function CheckoutPage() {
  const { cart, cartSubtotal, clearCart, createOrder, settings } = useStore();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [zone, setZone] = useState<"Dhaka" | "Outside Dhaka">("Dhaka");
  const [orderId, setOrderId] = useState<string | null>(null);

  const deliveryCharge =
    cartSubtotal >= settings.freeDeliveryMin
      ? 0
      : zone === "Dhaka"
      ? settings.dhakaCharge
      : settings.outsideDhakaCharge;

  const total = cartSubtotal + deliveryCharge;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !address.trim()) return;
    const order = createOrder({
      customerName: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      zone,
      deliveryCharge,
      items: cart.map((item) => ({
        name: item.product.name,
        qty: item.qty,
        price: item.unitPrice * item.qty,
      })),
      subtotal: cartSubtotal,
      total,
    });
    clearCart();
    setOrderId(order.id);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full">
        {orderId ? (
          <div className="glass-card rounded-3xl p-8 sm:p-12 text-center max-w-lg mx-auto space-y-4">
            <CheckCircle2 className="w-16 h-16 text-emerald-400 mx-auto" />
            <h1 className="text-2xl font-bold text-white">
              আপনার অর্ডার সফলভাবে সম্পন্ন হয়েছে!
            </h1>
            <p className="text-slate-300 text-sm">
              অর্ডার আইডি:{" "}
              <span className="font-bold text-[#E5C158]">{orderId}</span>
            </p>
            <p className="text-xs text-slate-400">
              আমাদের প্রতিনিধি শীঘ্রই আপনাকে কল করে অর্ডারটি কনফার্ম করবেন।
            </p>
            <div className="pt-3 flex flex-wrap justify-center gap-3">
              <Link
                href="/shop"
                className="gold-btn px-6 py-2.5 rounded-xl font-bold text-sm"
              >
                আরও কেনাকাটা করুন
              </Link>
              <Link
                href="/admin"
                className="px-6 py-2.5 rounded-xl border border-emerald-500/35 text-emerald-300 text-sm font-semibold"
              >
                অ্যাডমিন প্যানেলে দেখুন
              </Link>
            </div>
          </div>
        ) : (
          <>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              ক্যাশ অন ডেলিভারি চেকআউট
            </h1>

            {cart.length === 0 ? (
              <div className="glass-card rounded-2xl p-10 text-center space-y-4">
                <p className="text-slate-300 text-sm">আপনার কার্ট খালি।</p>
                <Link
                  href="/shop"
                  className="gold-btn inline-block px-6 py-2.5 rounded-xl font-bold text-sm"
                >
                  পণ্য দেখুন
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid lg:grid-cols-5 gap-6 items-start"
              >
                {/* Customer Info */}
                <div className="lg:col-span-3 glass-card rounded-2xl p-6 space-y-4">
                  <h2 className="font-bold text-white text-lg">
                    ডেলিভারি তথ্য দিন
                  </h2>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      আপনার নাম *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="সম্পূর্ণ নাম লিখুন"
                      className="w-full bg-[#071A14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      মোবাইল নম্বর *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="01XXXXXXXXX"
                      className="w-full bg-[#071A14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-300 mb-1">
                      সম্পূর্ণ ঠিকানা *
                    </label>
                    <textarea
                      required
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="বাসা/রোড নং, এলাকা, থানা, জেলা"
                      className="w-full bg-[#071A14] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs text-slate-300 mb-2">
                      ডেলিভারি এলাকা নির্বাচন করুন:
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setZone("Dhaka")}
                        className={`p-3 rounded-xl border text-xs font-semibold transition ${
                          zone === "Dhaka"
                            ? "bg-emerald-500/20 border-[#E5C158] text-white"
                            : "bg-[#071A14] border-white/10 text-slate-300"
                        }`}
                      >
                        ঢাকার ভেতরে (৳ {settings.dhakaCharge})
                      </button>
                      <button
                        type="button"
                        onClick={() => setZone("Outside Dhaka")}
                        className={`p-3 rounded-xl border text-xs font-semibold transition ${
                          zone === "Outside Dhaka"
                            ? "bg-emerald-500/20 border-[#E5C158] text-white"
                            : "bg-[#071A14] border-white/10 text-slate-300"
                        }`}
                      >
                        ঢাকার বাইরে (৳ {settings.outsideDhakaCharge})
                      </button>
                    </div>
                  </div>
                </div>

                {/* Order Summary */}
                <div className="lg:col-span-2 glass-card rounded-2xl p-6 space-y-4">
                  <h2 className="font-bold text-white text-lg">
                    অর্ডার সামারি
                  </h2>
                  <div className="space-y-3 border-b border-white/10 pb-4">
                    {cart.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center justify-between gap-2 text-sm"
                      >
                        <div className="min-w-0">
                          <p className="text-white truncate">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-slate-400">
                            পরিমাণ: {item.qty}
                          </p>
                        </div>
                        <span className="font-semibold text-[#E5C158] shrink-0">
                          ৳ {item.unitPrice * item.qty}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between text-slate-300">
                      <span>সাবটোটাল</span>
                      <span>৳ {cartSubtotal}</span>
                    </div>
                    <div className="flex justify-between text-slate-300">
                      <span className="inline-flex items-center gap-1">
                        <Truck className="w-3.5 h-3.5 text-emerald-400" /> ডেলিভারি চার্জ
                      </span>
                      <span>
                        {deliveryCharge === 0 ? "ফ্রি" : `৳ ${deliveryCharge}`}
                      </span>
                    </div>
                    <div className="flex justify-between font-bold text-lg text-white pt-2 border-t border-white/10">
                      <span>মোট</span>
                      <span className="text-[#E5C158]">৳ {total}</span>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-300 flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                    পেমেন্ট পদ্ধতি: Cash on Delivery (পণ্য হাতে পেয়ে টাকা দিন)
                  </div>

                  <button
                    type="submit"
                    className="gold-btn w-full py-3.5 rounded-xl font-bold text-sm shadow-lg shadow-amber-500/15"
                  >
                    অর্ডার কনফার্ম করুন — ৳ {total}
                  </button>
                </div>
              </form>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  );
}
