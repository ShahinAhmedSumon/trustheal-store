"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Check,
  ExternalLink,
  EyeOff,
  LayoutDashboard,
  MessageSquare,
  Package,
  Phone,
  Printer,
  Send,
  Settings,
  ShieldAlert,
  ShieldCheck,
  ShoppingCart,
  Trash2,
} from "lucide-react";
import { useStore } from "@/components/StoreProvider";
import { OrderStatus } from "@/lib/types";

type Tab = "dashboard" | "orders" | "products" | "reviews" | "settings";

export default function AdminPage() {
  const {
    settings,
    updateSettings,
    orders,
    updateOrderStatus,
    assignCourier,
    products,
    toggleProductPublish,
    reviews,
    updateReviewStatus,
    deleteReview,
  } = useStore();

  const [tab, setTab] = useState<Tab>("dashboard");
  const [savedMsg, setSavedMsg] = useState(false);

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const pendingCount = orders.filter((o) => o.status === "Pending").length;
  const confirmedCount = orders.filter((o) => o.status === "Confirmed").length;
  const deliveredCount = orders.filter((o) => o.status === "Delivered").length;
  const pendingReviewsCount = reviews.filter((r) => r.status === "Pending").length;

  const navItems: { key: Tab; label: string; icon: React.ReactNode; badge?: number }[] = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard className="w-4 h-4" /> },
    { key: "orders", label: "Orders", icon: <ShoppingCart className="w-4 h-4" />, badge: pendingCount },
    { key: "products", label: "Products", icon: <Package className="w-4 h-4" /> },
    { key: "reviews", label: "Reviews", icon: <MessageSquare className="w-4 h-4" />, badge: pendingReviewsCount },
    { key: "settings", label: "Settings", icon: <Settings className="w-4 h-4" /> },
  ];

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#071A14] text-slate-100 flex flex-col lg:flex-row">
      {/* Sidebar */}
      <aside className="lg:w-64 bg-[#05120E] border-b lg:border-b-0 lg:border-r border-white/10 p-4 flex flex-col justify-between shrink-0">
        <div>
          <div className="flex items-center justify-between lg:block mb-5 px-2">
            <div>
              <p className="text-lg font-bold tracking-[0.14em] text-white">
                {settings.shopName}
              </p>
              <p className="text-[11px] text-[#E5C158] font-medium">
                Admin Dashboard
              </p>
            </div>
            <Link
              href="/"
              className="lg:mt-3 inline-flex items-center gap-1.5 text-xs text-emerald-400 hover:underline"
            >
              Visit Store <ExternalLink className="w-3 h-3" />
            </Link>
          </div>

          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-1">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setTab(item.key)}
                className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap transition ${
                  tab === item.key
                    ? "bg-emerald-500/20 text-[#E5C158] border border-emerald-500/30"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  {item.label}
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-[#E5C158] text-[#071A14] text-[10px] font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 sm:p-8 overflow-x-hidden">
        {/* Dashboard Tab */}
        {tab === "dashboard" && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-white">Dashboard Overview</h1>
                <p className="text-xs text-slate-400 mt-0.5">
                  Real-time summary of your COD e-commerce store
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live COD Active
              </span>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: "Total Revenue", val: `৳ ${revenue}`, color: "text-[#E5C158]" },
                { label: "Pending Orders", val: pendingCount, color: "text-amber-400" },
                { label: "Confirmed", val: confirmedCount, color: "text-emerald-400" },
                { label: "Delivered", val: deliveredCount, color: "text-sky-400" },
              ].map((kpi) => (
                <div key={kpi.label} className="glass-card rounded-2xl p-5">
                  <p className="text-xs text-slate-400">{kpi.label}</p>
                  <p className={`text-2xl sm:text-3xl font-bold mt-2 ${kpi.color}`}>
                    {kpi.val}
                  </p>
                </div>
              ))}
            </div>

            <div className="glass-card rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-white text-base">Recent Orders</h2>
                <button
                  onClick={() => setTab("orders")}
                  className="text-xs text-[#E5C158] hover:underline"
                >
                  View all →
                </button>
              </div>
              <div className="space-y-3">
                {orders.slice(0, 4).map((o) => (
                  <div
                    key={o.id}
                    className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-[#071A14] border border-white/10"
                  >
                    <div>
                      <p className="text-sm font-semibold text-white">
                        {o.id} • {o.customerName}
                      </p>
                      <p className="text-xs text-slate-400">
                        {o.phone} • {o.address}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {o.successRate >= 70 ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5" /> {o.successRate}% Safe
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 text-xs font-semibold">
                          <ShieldAlert className="w-3.5 h-3.5" /> {o.successRate}% Risky
                        </span>
                      )}
                      <span className="font-bold text-[#E5C158] text-sm">
                        ৳ {o.total}
                      </span>
                      <a
                        href={`tel:${o.phone}`}
                        className="p-2 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                        title="Call Customer"
                      >
                        <Phone className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Orders Tab */}
        {tab === "orders" && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold text-white">
              Order Management & Fraud Protection
            </h1>
            <div className="glass-card rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[760px]">
                <thead className="border-b border-white/10 text-xs text-slate-400 uppercase">
                  <tr>
                    <th className="p-4">Order</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Fraud Check</th>
                    <th className="p-4">Total</th>
                    <th className="p-4">Status</th>
                    <th className="p-4">Courier</th>
                    <th className="p-4">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {orders.map((o) => (
                    <tr key={o.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 font-semibold text-[#E5C158]">{o.id}</td>
                      <td className="p-4">
                        <p className="font-medium text-white">{o.customerName}</p>
                        <p className="text-xs text-slate-400">{o.phone}</p>
                      </td>
                      <td className="p-4">
                        {o.successRate >= 70 ? (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 text-xs font-semibold">
                            <ShieldCheck className="w-3.5 h-3.5" /> {o.successRate}% Safe
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-400 text-xs font-semibold">
                            <ShieldAlert className="w-3.5 h-3.5" /> {o.successRate}% Risky
                          </span>
                        )}
                      </td>
                      <td className="p-4 font-bold text-white">৳ {o.total}</td>
                      <td className="p-4">
                        <select
                          value={o.status}
                          onChange={(e) =>
                            updateOrderStatus(o.id, e.target.value as OrderStatus)
                          }
                          className="bg-[#071A14] border border-white/15 rounded-lg px-2 py-1 text-xs text-white"
                        >
                          {[
                            "Pending",
                            "Confirmed",
                            "Ready to Ship",
                            "On Delivery",
                            "Delivered",
                            "Cancelled",
                            "Return",
                          ].map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </td>
                      <td className="p-4 text-xs text-slate-300">{o.courier}</td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <a
                            href={`tel:${o.phone}`}
                            className="p-1.5 rounded-lg bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25"
                            title="Click to Call"
                          >
                            <Phone className="w-4 h-4" />
                          </a>
                          <button
                            onClick={() => assignCourier(o.id, "Steadfast")}
                            className="p-1.5 rounded-lg bg-amber-500/15 text-[#E5C158] hover:bg-amber-500/25"
                            title="Send to Steadfast"
                          >
                            <Send className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => window.print()}
                            className="p-1.5 rounded-lg bg-white/10 text-slate-200 hover:bg-white/20"
                            title="Print Invoice"
                          >
                            <Printer className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Products Tab */}
        {tab === "products" && (
          <div className="space-y-5">
            <h1 className="text-2xl font-bold text-white">Products & Inventory</h1>
            <div className="glass-card rounded-2xl overflow-x-auto">
              <table className="w-full text-left text-sm min-w-[640px]">
                <thead className="border-b border-white/10 text-xs text-slate-400 uppercase">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-white/[0.02]">
                      <td className="p-4 flex items-center gap-3">
                        <img
                          src={p.image}
                          alt={p.name}
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                        <div>
                          <p className="font-medium text-white">{p.name}</p>
                          <p className="text-xs text-slate-400">{p.sku}</p>
                        </div>
                      </td>
                      <td className="p-4 text-xs text-emerald-300">{p.category}</td>
                      <td className="p-4 font-bold text-[#E5C158]">৳ {p.price}</td>
                      <td className="p-4 text-xs">{p.stock} pcs</td>
                      <td className="p-4">
                        <button
                          onClick={() => toggleProductPublish(p.id)}
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            p.published
                              ? "bg-emerald-500/20 text-emerald-300"
                              : "bg-slate-700 text-slate-300"
                          }`}
                        >
                          {p.published ? "Published" : "Hidden"}
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Reviews Tab (Full Admin Control) */}
        {tab === "reviews" && (
          <div className="space-y-5">
            <div>
              <h1 className="text-2xl font-bold text-white">
                Customer Reviews (Admin Control)
              </h1>
              <p className="text-xs text-slate-400 mt-1">
                Approve, hide, or delete reviews before they appear on product pages.
              </p>
            </div>
            <div className="space-y-3">
              {reviews.map((r) => (
                <div
                  key={r.id}
                  className="glass-card rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-sm">
                        {r.customerName}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full text-[11px] font-semibold ${
                          r.status === "Approved"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : r.status === "Pending"
                            ? "bg-amber-500/20 text-[#E5C158]"
                            : "bg-slate-700 text-slate-300"
                        }`}
                      >
                        {r.status}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 mt-1">{r.comment}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateReviewStatus(r.id, "Approved")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-300 text-xs font-semibold hover:bg-emerald-500/30"
                    >
                      <Check className="w-3.5 h-3.5" /> Approve
                    </button>
                    <button
                      onClick={() => updateReviewStatus(r.id, "Hidden")}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 text-slate-200 text-xs font-semibold hover:bg-white/20"
                    >
                      <EyeOff className="w-3.5 h-3.5" /> Hide
                    </button>
                    <button
                      onClick={() => deleteReview(r.id)}
                      className="p-1.5 rounded-lg bg-rose-500/15 text-rose-400 hover:bg-rose-500/25"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Settings Tab (Dynamic Shop Name + Delivery Charges) */}
        {tab === "settings" && (
          <form onSubmit={handleSaveSettings} className="max-w-2xl space-y-6">
            <h1 className="text-2xl font-bold text-white">Store Settings</h1>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-[#E5C158] text-sm uppercase tracking-wider">
                General Store Info
              </h2>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Shop Name (পুরো ওয়েবসাইটে সাথে সাথে আপডেট হবে)
                </label>
                <input
                  type="text"
                  value={settings.shopName}
                  onChange={(e) => updateSettings({ shopName: e.target.value })}
                  className="w-full bg-[#071A14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Hotline Phone
                  </label>
                  <input
                    type="text"
                    value={settings.hotline}
                    onChange={(e) => updateSettings({ hotline: e.target.value })}
                    className="w-full bg-[#071A14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    value={settings.whatsapp}
                    onChange={(e) => updateSettings({ whatsapp: e.target.value })}
                    className="w-full bg-[#071A14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">
                  Top Announcement Bar
                </label>
                <input
                  type="text"
                  value={settings.announcement}
                  onChange={(e) => updateSettings({ announcement: e.target.value })}
                  className="w-full bg-[#071A14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#E5C158]"
                />
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 space-y-4">
              <h2 className="font-bold text-[#E5C158] text-sm uppercase tracking-wider">
                Delivery & COD Charges
              </h2>
              <div className="grid sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Inside Dhaka (৳)
                  </label>
                  <input
                    type="number"
                    value={settings.dhakaCharge}
                    onChange={(e) =>
                      updateSettings({ dhakaCharge: Number(e.target.value) })
                    }
                    className="w-full bg-[#071A14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Outside Dhaka (৳)
                  </label>
                  <input
                    type="number"
                    value={settings.outsideDhakaCharge}
                    onChange={(e) =>
                      updateSettings({ outsideDhakaCharge: Number(e.target.value) })
                    }
                    className="w-full bg-[#071A14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-300 mb-1">
                    Free Delivery Min (৳)
                  </label>
                  <input
                    type="number"
                    value={settings.freeDeliveryMin}
                    onChange={(e) =>
                      updateSettings({ freeDeliveryMin: Number(e.target.value) })
                    }
                    className="w-full bg-[#071A14] border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button
                type="submit"
                className="gold-btn px-7 py-3 rounded-xl font-bold text-sm"
              >
                Save Settings
              </button>
              {savedMsg && (
                <span className="text-emerald-400 text-sm font-semibold">
                  ✓ Saved! Changes are live across the store.
                </span>
              )}
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
