"use client";

import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone, ShieldCheck, Truck, Headphones } from "lucide-react";
import { useStore } from "@/components/StoreProvider";

export function Footer() {
  const { settings } = useStore();

  return (
    <footer className="border-t border-emerald-500/15 bg-[#05120E] mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Trust Row */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10 pb-10 border-b border-white/10">
          <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
            <ShieldCheck className="w-8 h-8 text-[#E5C158] shrink-0" />
            <div>
              <h4 className="font-semibold text-white text-sm">১০০% অরিজিনাল পণ্য</h4>
              <p className="text-xs text-slate-400">চেক করে ডেলিভারি নিন</p>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
            <Truck className="w-8 h-8 text-emerald-400 shrink-0" />
            <div>
              <h4 className="font-semibold text-white text-sm">ক্যাশ অন ডেলিভারি</h4>
              <p className="text-xs text-slate-400">
                ঢাকায় ৳{settings.dhakaCharge} • বাইরে ৳{settings.outsideDhakaCharge}
              </p>
            </div>
          </div>
          <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
            <Headphones className="w-8 h-8 text-[#E5C158] shrink-0" />
            <div>
              <h4 className="font-semibold text-white text-sm">সরাসরি কল সাপোর্ট</h4>
              <p className="text-xs text-slate-400">হটলাইন: {settings.hotline}</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-sm">
          <div>
            <h3 className="text-xl font-bold tracking-[0.14em] text-white mb-2">
              {settings.shopName}
            </h3>
            <p className="text-slate-400 leading-relaxed">{settings.tagline}</p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3">দ্রুত লিংক</h4>
            <ul className="space-y-2 text-slate-400">
              <li><Link href="/shop" className="hover:text-[#E5C158]">সব পণ্য</Link></li>
              <li><Link href="/shop?category=Health+%26+Beauty" className="hover:text-[#E5C158]">হেলথ ও বিউটি</Link></li>
              <li><Link href="/shop?category=Jewelry" className="hover:text-[#E5C158]">জুয়েলারি</Link></li>
              <li><Link href="/admin" className="hover:text-emerald-400">অ্যাডমিন প্যানেল</Link></li>
            </ul>
          </div>
          <div className="space-y-2 text-slate-400">
            <h4 className="font-semibold text-white mb-3">যোগাযোগ</h4>
            <p className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#E5C158]" /> {settings.address}
            </p>
            <p className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" /> {settings.hotline}
            </p>
            <p className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#E5C158]" /> {settings.email}
            </p>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 text-center text-xs text-slate-500">
          © ২০২৬ {settings.shopName} — সর্বস্বত্ব সংরক্ষিত
        </div>
      </div>
    </footer>
  );
}
