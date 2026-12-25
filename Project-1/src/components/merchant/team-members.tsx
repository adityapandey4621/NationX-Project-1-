"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { addBusinessMemberAction, removeBusinessMemberAction } from "@/server/actions/shop";
import type { FormState } from "@/server/auth/actions";
import type { BusinessMemberRow } from "@/server/services";

interface TeamMembersProps {
  shopId: string;
  isOwner: boolean;
  members: BusinessMemberRow[];
}

export function TeamMembers({ shopId, isOwner, members }: TeamMembersProps) {
  const [state, action, pending] = useActionState<FormState, FormData>(addBusinessMemberAction, {});

  return (
    <div className="space-y-4">
      <ul className="divide-y rounded-lg border">
        {members.map((m) => (
          <li key={m.user_id} className="flex flex-wrap items-center justify-between gap-2 p-3 text-sm">
            <div className="min-w-0">
              <p className="truncate font-medium">{m.full_name || m.email || "Team member"}</p>
              {m.email ? <p className="truncate text-xs text-muted-foreground">{m.email}</p> : null}
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium capitalize">{m.role}</span>
              {isOwner && m.role !== "owner" ? (
                <form action={removeBusinessMemberAction}>
                  <input type="hidden" name="shop_id" value={shopId} />
                  <input type="hidden" name="member_user_id" value={m.user_id} />
                  <Button type="submit" size="xs" variant="ghost">
                    Remove
                  </Button>
                </form>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      {isOwner ? (
        <form action={action} className="flex flex-col gap-2 sm:flex-row sm:items-end">
          <input type="hidden" name="shop_id" value={shopId} />
          <div className="flex-1 space-y-1">
            <label htmlFor="member-email" className="text-xs font-medium text-muted-foreground">
              Add or update staff by NationX email
            </label>
            <Input
              id="member-email"
              name="email"
              type="email"
              required
              placeholder="staff@example.com"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="member-role" className="text-xs font-medium text-muted-foreground">
              Role
            </label>
            <select
              id="member-role"
              name="role"
              defaultValue="manager"
              className="h-9 rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="manager">Manager (can edit)</option>
              <option value="employee">Employee (view only)</option>
            </select>
          </div>
          <Button type="submit" disabled={pending}>
            {pending ? "Saving..." : "Add / Update"}
          </Button>
        </form>
      ) : null}

      {state.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
      {state.message ? <p className="text-sm text-emerald-700">{state.message}</p> : null}
    </div>
  );
}
