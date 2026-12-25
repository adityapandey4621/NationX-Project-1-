import type { Metadata } from "next";
import Link from "next/link";
import { Download, ShieldCheck, Smartphone, Store, Search } from "lucide-react";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Get the NationX App — Local Discovery for Khammam",
  description: "Install NationX on your phone to discover verified local shops, products, and services in Khammam, Telangana.",
};

export default function DownloadPage() {
  const apkUrl = siteConfig.androidApkUrl;

  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-emerald-500 selection:text-black">
      <div className="relative overflow-hidden px-6 pt-20 pb-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-medium text-emerald-400">
            <Smartphone className="h-4 w-4" />
            <span>NationX Mobile • Khammam Local Discovery</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl text-white">
            Your Neighbourhood Shops, <span className="text-emerald-400">Direct &amp; Verified</span>
          </h1>

          <p className="mt-6 text-lg text-neutral-300 sm:text-xl max-w-2xl mx-auto leading-relaxed">
            Discover real kirana, pharmacy, hardware, electrical, and salon storefronts in Khammam.
            Check live stock status and contact shops directly with zero middleman fees.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            {apkUrl ? (
              <a
                href={apkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xl bg-emerald-500 px-8 py-4 text-base font-bold text-neutral-950 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/25 active:scale-95"
              >
                <Download className="h-5 w-5" />
                <span>Download Android APK</span>
              </a>
            ) : (
              <Link
                href="/app"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 rounded-xl bg-emerald-500 px-8 py-4 text-base font-bold text-neutral-950 hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/25 active:scale-95"
              >
                <Download className="h-5 w-5" />
                <span>Install Web App (Android &amp; iOS)</span>
              </Link>
            )}

            <Link
              href="/explore"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-800 bg-neutral-900/80 px-6 py-4 text-base font-semibold text-neutral-200 hover:bg-neutral-800 transition-all"
            >
              <span>Explore on Web First</span>
            </Link>
          </div>

          <p className="mt-4 text-xs text-neutral-500">
            {apkUrl
              ? "Verified HTTPS download • Compatible with Android 8.0+"
              : "Works offline as a lightweight Progressive Web App — no Play Store required."}
          </p>
        </div>
      </div>

      <div className="border-t border-neutral-900 bg-neutral-900/40 py-16 px-6 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-2xl font-bold text-center sm:text-3xl">Built for Khammam Local Commerce</h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <Search className="h-8 w-8 text-emerald-400" />
              <h3 className="mt-4 text-lg font-bold">Search Items &amp; Shops</h3>
              <p className="mt-2 text-sm text-neutral-400">
                Find daily essentials, medicines, tools, and local services in English or Telugu across your locality.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <Store className="h-8 w-8 text-emerald-400" />
              <h3 className="mt-4 text-lg font-bold">Real Local Merchants</h3>
              <p className="mt-2 text-sm text-neutral-400">
                Every storefront is verified by our team before going live, with direct Call and WhatsApp contact.
              </p>
            </div>

            <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
              <ShieldCheck className="h-8 w-8 text-emerald-400" />
              <h3 className="mt-4 text-lg font-bold">Honest Availability</h3>
              <p className="mt-2 text-sm text-neutral-400">
                No fake stock promises — items show confirmed availability or prompt you to call the shop directly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
