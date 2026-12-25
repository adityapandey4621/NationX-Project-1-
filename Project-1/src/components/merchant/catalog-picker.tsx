"use client";

import Image from "next/image";
import { useActionState, useEffect, useState } from "react";
import { Search, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { adoptCatalogProductAction } from "@/server/actions/catalogue";
import type { FormState } from "@/server/auth/actions";
import type { CatalogProduct } from "@/server/validation";

interface CategoryOption {
  id: string;
  name: string;
}

interface CatalogPickerProps {
  shopId: string;
  defaultCategoryId: string | null;
  categories: CategoryOption[];
  existingNames: string[];
}

function AdoptRow({
  shopId,
  item,
  alreadyAdded,
}: {
  shopId: string;
  item: CatalogProduct;
  alreadyAdded: boolean;
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(adoptCatalogProductAction, {});
  const added = alreadyAdded || Boolean(state.message);

  return (
    <div className="flex flex-col gap-3 rounded-xl border bg-background p-3 sm:flex-row sm:items-center">
      <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-white p-1">
        {item.image_url ? (
          <Image src={item.image_url} alt={item.name} fill unoptimized sizes="64px" className="object-contain p-1" />
        ) : (
          <span className="text-[10px] text-muted-foreground">No photo</span>
        )}
      </div>
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="truncate text-sm font-medium">{item.name}</p>
        {item.name_te ? (
          <p lang="te" className="truncate text-xs text-muted-foreground">
            {item.name_te}
          </p>
        ) : null}
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {item.unit ? <span className="rounded bg-muted px-1.5 py-0.5 font-medium text-foreground">{item.unit}</span> : null}
          {item.brand ? <span>{item.brand}</span> : null}
          {item.category_name ? <span>· {item.category_name}</span> : null}
        </div>
        {state.error ? <p className="text-xs text-destructive">{state.error}</p> : null}
      </div>

      {added ? (
        <span className="inline-flex items-center gap-1 self-start rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700 sm:self-center">
          <Check className="size-3.5" /> Added
        </span>
      ) : (
        <form action={action} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="shop_id" value={shopId} />
          <input type="hidden" name="catalog_product_id" value={item.id} />
          <input type="hidden" name="stock_status" value="in_stock" />
          <Input
            name="price"
            type="number"
            step="0.01"
            min="0"
            placeholder="Price ₹ (opt)"
            aria-label={`Selling price for ${item.name}`}
            className="h-8 w-28 text-xs"
          />
          <Button type="submit" size="sm" disabled={pending} className="h-8 gap-1">
            <Plus className="size-3.5" />
            {pending ? "Adding..." : "Add"}
          </Button>
        </form>
      )}
    </div>
  );
}

export function CatalogPicker({
  shopId,
  defaultCategoryId,
  categories,
  existingNames,
}: CatalogPickerProps) {
  const [query, setQuery] = useState("");
  const [categoryId, setCategoryId] = useState<string>(defaultCategoryId ?? "");
  const [items, setItems] = useState<CatalogProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const existingSet = new Set(existingNames.map((n) => n.trim().toLowerCase()));

  useEffect(() => {
    const controller = new AbortController();
    const timer = setTimeout(async () => {
      setLoading(true);
      setError(null);
      try {
        const params = new URLSearchParams({ limit: "12" });
        if (query.trim()) params.set("q", query.trim());
        if (categoryId) params.set("category_id", categoryId);
        const res = await fetch(`/api/v1/merchant/catalog?${params.toString()}`, {
          signal: controller.signal,
        });
        if (!res.ok) throw new Error("Could not load catalog");
        const json = (await res.json()) as { ok?: boolean; data?: { items?: CatalogProduct[] } };
        setItems(json.data?.items ?? []);
      } catch (e) {
        if ((e as Error).name !== "AbortError") {
          setError("Could not load master catalog right now.");
        }
      } finally {
        setLoading(false);
      }
    }, 250);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, categoryId]);

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search master catalog (e.g. Amul, Atta, Paracetamol, MCB, Haircut)..."
            className="pl-9"
          />
        </div>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
          aria-label="Filter master catalog by category"
          className="h-9 rounded-md border border-input bg-background px-3 text-sm"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      {error ? <p className="text-sm text-destructive">{error}</p> : null}
      {loading ? (
        <p className="text-sm text-muted-foreground">Searching verified catalog...</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-muted-foreground">No matching items in the master catalog. Add it manually below.</p>
      ) : (
        <div className="grid gap-2.5">
          {items.map((item) => (
            <AdoptRow
              key={item.id}
              shopId={shopId}
              item={item}
              alreadyAdded={existingSet.has(item.name.trim().toLowerCase())}
            />
          ))}
        </div>
      )}
    </div>
  );
}
