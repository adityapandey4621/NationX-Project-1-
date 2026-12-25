import { Linking } from "react-native";
import Constants from "expo-constants";
import { configResult } from "../config";
import type { AppVersionInfo } from "./types";

/**
 * The current application version bundled into this APK.
 */
export const CURRENT_APP_VERSION = Constants.expoConfig?.version ?? "1.0.0";
export const CURRENT_BUILD_NUMBER = (Constants.expoConfig?.android?.versionCode as number) ?? 1;

/** Only allow HTTPS APK download links (HTTP permitted in __DEV__ only). */
export function isSafeDownloadUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw);
    return parsed.protocol === "https:" || (typeof __DEV__ !== "undefined" && __DEV__ && parsed.protocol === "http:");
  } catch {
    return false;
  }
}

/**
 * Compares two semantic version strings (e.g. "1.1.0" vs "1.0.0").
 * Returns > 0 if v1 > v2, < 0 if v1 < v2, and 0 if equal.
 */
export function compareVersions(v1: string, v2: string): number {
  const parts1 = v1.split(".").map((n) => parseInt(n, 10) || 0);
  const parts2 = v2.split(".").map((n) => parseInt(n, 10) || 0);
  const len = Math.max(parts1.length, parts2.length);

  for (let i = 0; i < len; i++) {
    const num1 = parts1[i] ?? 0;
    const num2 = parts2[i] ?? 0;
    if (num1 > num2) return 1;
    if (num1 < num2) return -1;
  }
  return 0;
}

export interface CheckUpdateResult {
  hasUpdate: boolean;
  isMandatory: boolean;
  info: AppVersionInfo | null;
}

function defaultVersionEndpoint(): string | null {
  if (!configResult.ok) return null;
  return `${configResult.config.apiUrl}/api/v1/app/version`;
}

/**
 * Checks if a newer version of the APK is available for download on the server.
 */
export async function checkForApkUpdate(
  versionEndpointUrl = defaultVersionEndpoint(),
  currentVersion = CURRENT_APP_VERSION
): Promise<CheckUpdateResult> {
  if (!versionEndpointUrl || !isSafeDownloadUrl(versionEndpointUrl)) {
    return { hasUpdate: false, isMandatory: false, info: null };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 6000);

    const res = await fetch(versionEndpointUrl, {
      signal: controller.signal,
      headers: { Accept: "application/json" },
    }).finally(() => clearTimeout(timeout));

    if (!res.ok) {
      return { hasUpdate: false, isMandatory: false, info: null };
    }

    const data: AppVersionInfo = await res.json();
    if (!data.download_url || !isSafeDownloadUrl(data.download_url)) {
      return { hasUpdate: false, isMandatory: false, info: null };
    }

    const hasUpdate = compareVersions(data.version, currentVersion) > 0;
    const isMandatory =
      hasUpdate && (data.is_mandatory || compareVersions(currentVersion, data.min_required_version) < 0);

    return { hasUpdate, isMandatory, info: hasUpdate ? data : null };
  } catch {
    // Fail silently when offline or network drops during sideload check
    return { hasUpdate: false, isMandatory: false, info: null };
  }
}

/**
 * Triggers native Android download/installation of the APK from a validated HTTPS URL.
 */
export async function triggerApkDownload(downloadUrl: string): Promise<boolean> {
  if (!isSafeDownloadUrl(downloadUrl)) return false;
  try {
    const canOpen = await Linking.canOpenURL(downloadUrl);
    if (canOpen) {
      await Linking.openURL(downloadUrl);
      return true;
    }
  } catch {
    // fallback
  }
  return false;
}
