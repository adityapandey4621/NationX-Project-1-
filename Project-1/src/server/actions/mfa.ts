"use server";

import { revalidatePath } from "next/cache";
import { requireUser } from "../auth/session";
import { createRequestClient } from "../supabase/server";

export interface MfaActionState {
  error?: string;
  message?: string;
  factorId?: string;
  qrCode?: string;
  secret?: string;
}

export async function enrollTotpAction(): Promise<MfaActionState> {
  await requireUser("/account");
  const db = await createRequestClient();
  const { data, error } = await db.auth.mfa.enroll({
    factorType: "totp",
    friendlyName: "NationX Authenticator",
  });
  if (error || !data) {
    return { error: error?.message ?? "Could not start two-factor setup." };
  }
  return {
    factorId: data.id,
    qrCode: data.totp.qr_code,
    secret: data.totp.secret,
  };
}

export async function verifyTotpAction(_prev: MfaActionState, formData: FormData): Promise<MfaActionState> {
  await requireUser("/account");
  const factorId = String(formData.get("factor_id") ?? "").trim();
  const code = String(formData.get("code") ?? "").replace(/\s+/g, "");
  if (!factorId || !/^\d{6}$/.test(code)) {
    return { error: "Enter the 6-digit code from your authenticator app.", factorId };
  }
  const db = await createRequestClient();
  const { error } = await db.auth.mfa.challengeAndVerify({ factorId, code });
  if (error) {
    return { error: "Invalid code. Please check your authenticator app and try again.", factorId };
  }
  revalidatePath("/account");
  return { message: "Two-factor authentication enabled." };
}

export async function unenrollTotpAction(formData: FormData): Promise<void> {
  await requireUser("/account");
  const factorId = String(formData.get("factor_id") ?? "").trim();
  if (!factorId) return;
  const db = await createRequestClient();
  await db.auth.mfa.unenroll({ factorId });
  revalidatePath("/account");
}
