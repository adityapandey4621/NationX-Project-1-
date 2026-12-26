"use client";

import { useActionState, useState, useTransition } from "react";
import { ShieldCheck, ShieldAlert } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { enrollTotpAction, unenrollTotpAction, verifyTotpAction, type MfaActionState } from "@/server/actions/mfa";

export interface MfaFactorSummary {
  id: string;
  friendlyName: string;
  status: string;
}

export function MfaSettings({ factors }: { factors: MfaFactorSummary[] }) {
  const [enrollData, setEnrollData] = useState<MfaActionState | null>(null);
  const [starting, startEnroll] = useTransition();
  const [verifyState, verifyAction, verifying] = useActionState<MfaActionState, FormData>(verifyTotpAction, {});

  const verified = factors.filter((f) => f.status === "verified");

  const handleStart = () => {
    startEnroll(async () => {
      const res = await enrollTotpAction();
      setEnrollData(res);
    });
  };

  return (
    <div className="space-y-4">
      {verified.length > 0 ? (
        <div className="space-y-3">
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">
            <ShieldCheck className="size-4 shrink-0" />
            <span>Two-factor authentication (TOTP) is active on your account.</span>
          </div>
          <ul className="divide-y rounded-lg border">
            {verified.map((f) => (
              <li key={f.id} className="flex items-center justify-between gap-3 p-3 text-sm">
                <div>
                  <p className="font-medium">{f.friendlyName || "Authenticator App"}</p>
                  <p className="text-xs text-muted-foreground">Status: verified</p>
                </div>
                <form action={unenrollTotpAction}>
                  <input type="hidden" name="factor_id" value={f.id} />
                  <Button type="submit" size="xs" variant="outline">
                    Remove
                  </Button>
                </form>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="space-y-3">
          <div className="flex items-center gap-2 rounded-lg border bg-muted/40 p-3 text-sm text-muted-foreground">
            <ShieldAlert className="size-4 shrink-0" />
            <span>Protect admin and merchant access with an authenticator app (Google Authenticator / Authy).</span>
          </div>

          {!enrollData?.factorId ? (
            <Button type="button" onClick={handleStart} disabled={starting} variant="outline">
              {starting ? "Starting setup..." : "Enable Authenticator App (2FA)"}
            </Button>
          ) : (
            <div className="space-y-3 rounded-lg border p-4">
              <p className="text-sm font-medium">1. Scan this QR code in your authenticator app</p>
              {enrollData.qrCode ? (
                <div className="inline-block rounded-lg border bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={enrollData.qrCode} alt="TOTP QR code" className="size-40" />
                </div>
              ) : null}
              {enrollData.secret ? (
                <p className="text-xs text-muted-foreground">
                  Manual key: <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-foreground">{enrollData.secret}</code>
                </p>
              ) : null}

              <form action={verifyAction} className="space-y-2 pt-2">
                <input type="hidden" name="factor_id" value={enrollData.factorId} />
                <label htmlFor="totp-code" className="block text-sm font-medium">
                  2. Enter the 6-digit verification code
                </label>
                <div className="flex gap-2">
                  <Input
                    id="totp-code"
                    name="code"
                    inputMode="numeric"
                    pattern="[0-9]{6}"
                    maxLength={6}
                    required
                    placeholder="123456"
                    className="w-36 font-mono tracking-widest"
                  />
                  <Button type="submit" disabled={verifying}>
                    {verifying ? "Verifying..." : "Verify & Enable"}
                  </Button>
                </div>
                {verifyState.error ? <p className="text-xs text-destructive">{verifyState.error}</p> : null}
                {verifyState.message ? <p className="text-xs text-emerald-700">{verifyState.message}</p> : null}
              </form>
            </div>
          )}
          {enrollData?.error ? <p className="text-xs text-destructive">{enrollData.error}</p> : null}
        </div>
      )}
    </div>
  );
}
