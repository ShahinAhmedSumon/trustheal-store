import type { Metadata } from "next";
import { Hind_Siliguri } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/components/StoreProvider";
import { CartDrawer } from "@/components/CartDrawer";

const hindSiliguri = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-hind-siliguri",
});

export const metadata: Metadata = {
  title: "TRUSTHEAL BD — প্রিমিয়াম বিউটি, জুয়েলারি ও লাইফস্টাইল",
  description:
    "সারা বাংলাদেশে ক্যাশ অন ডেলিভারিতে অরিজিনাল হেলথ ও বিউটি, জুয়েলারি ও লাইফস্টাইল পণ্য অর্ডার করুন।",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn" className={hindSiliguri.variable}>
      <body className="min-h-screen antialiased selection:bg-emerald-500/30">
        <StoreProvider>
          {children}
          <CartDrawer />
        </StoreProvider>
      </body>
    </html>
  );
}
