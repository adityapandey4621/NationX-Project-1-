import { NextResponse } from "next/server";
import { siteConfig } from "@/lib/site-config";

export const dynamic = "force-dynamic";

/** Public mobile app version manifest for the in-app updater. */
export async function GET() {
  return NextResponse.json({
    version: "1.0.0",
    min_required_version: "1.0.0",
    is_mandatory: false,
    download_url: siteConfig.androidApkUrl,
    release_notes: "Initial NationX Khammam local discovery release.",
  });
}
