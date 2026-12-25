import Image from "next/image";
import Link from "next/link";
import { Package } from "lucide-react";
import { Price } from "@/components/product/price";
import type { StockLabelKey } from "@/lib/stock";

export interface ProductCardProps {
  name: string;
  nameTe?: string | null | undefined;
  unit: string | null;
  price: number | null;
  mrp: number | null;
  imageUrl: string | null;
  /** The EFFECTIVE status: stale or unconfirmed stock arrives as call_to_confirm. */
  stock: StockLabelKey;
  /** Storefront template of the selling shop; decides whether a stock label is meaningful. */
  template?: string | null | undefined;
  /** Selling shop line, shown when the card appears outside that shop's own page. */
  shopLine?: string | undefined;
  /** Link target (the selling storefront). Omit on the storefront itself. */
  href?: string | undefined;
  /** Sample data is labelled so it can never pass as a real listing. */
  sample?: boolean | undefined;
}

/**
 * One listed item (product or service). Prices, MRP and availability are shown
 * exactly as the shop recorded them; a missing price reads "Call for price".
 * Used on the homepage, search results and storefronts.
 */
export function ProductCard({ name, nameTe, unit, price, mrp, imageUrl, shopLine, href, sample }: ProductCardProps) {
  const body = (
    <>
      <div className={`relative w-full overflow-hidden bg-white p-2 flex items-center justify-center border-b ${imageUrl ? "aspect-square" : "h-24"}`}>
        {imageUrl ? (
          <Image src={imageUrl} alt={name} fill unoptimized loading="lazy" sizes="(min-width: 1024px) 20vw, 45vw" className="object-contain p-2 hover:scale-105 transition-transform duration-300" />
        ) : (
          <Package aria-hidden className="absolute inset-0 m-auto size-7 text-muted-foreground/40" strokeWidth={1.25} />
        )}
        {sample ? <span className="absolute top-2 left-2 rounded-full bg-marigold px-2 py-0.5 text-[11px] font-semibold text-marigold-foreground">Sample</span> : null}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-2 p-3">
        <div>
          {unit ? (
            <p className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider mb-0.5">{unit}</p>
          ) : null}
          <p className="line-clamp-2 text-sm leading-snug font-semibold text-foreground/90 group-hover:text-primary transition-colors">
            {name}
            {nameTe ? (
              <span lang="te" className="block text-xs font-normal text-muted-foreground mt-0.5">
                {nameTe}
              </span>
            ) : null}
          </p>
        </div>
        
        <div className="flex items-center justify-between gap-2 pt-1 border-t border-border/40 mt-auto">
          <div className="min-w-0">
            {price !== null ? (
              <Price price={price} mrp={mrp} unit={null} />
            ) : (
              <span className="text-xs font-medium text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full inline-block">
                In store
              </span>
            )}
          </div>
          <span className="shrink-0 text-xs font-semibold px-2.5 py-1 rounded-lg border border-primary/40 text-primary bg-primary/5 hover:bg-primary hover:text-primary-foreground transition-colors">
            Ask Shop
          </span>
        </div>
        {shopLine ? <p className="truncate pt-1 text-[11px] text-muted-foreground">{shopLine}</p> : null}
      </div>
    </>
  );
  const cls = "group flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-card transition-all";
  return href ? (
    <Link href={href} className={`${cls} hover:-translate-y-0.5 hover:shadow-lift focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}
