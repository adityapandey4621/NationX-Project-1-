import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { requireRole } from "@/server/auth/session";
import { listAuditLogsForAdmin } from "@/server/services";
import { createRequestClient } from "@/server/supabase/server";

export const metadata: Metadata = { title: "Audit log" };

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Kolkata",
});

export default async function AdminAuditPage() {
  await requireRole("admin", "/admin/audit");
  const logs = await listAuditLogsForAdmin(await createRequestClient(), 50, 0);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">System audit log</h1>
          <p className="text-sm text-muted-foreground">Immutable record of administrative and staff actions (latest 50).</p>
        </div>
        <Link href="/admin" className={buttonVariants({ variant: "outline" })}>
          ← Admin home
        </Link>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Recent events</CardTitle>
          <CardDescription>Rows cannot be edited or deleted once written.</CardDescription>
        </CardHeader>
        <CardContent>
          {logs.length === 0 ? (
            <p className="text-sm text-muted-foreground">No audit events recorded yet.</p>
          ) : (
            <ul className="divide-y">
              {logs.map((row) => (
                <li key={row.id} className="space-y-1 py-3 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-primary">{row.action}</span>
                    <span className="text-xs text-muted-foreground">{dateFormat.format(new Date(row.created_at))}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Actor: <strong className="text-foreground">{row.actor_email || row.actor_user_id || "system"}</strong> · Target:{" "}
                    <span className="font-mono">{row.target_table}</span>
                    {row.target_id ? ` (${row.target_id})` : ""}
                  </p>
                  {row.reason ? <p className="text-xs text-foreground">Reason: {row.reason}</p> : null}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
