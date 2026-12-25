import { NextRequest } from "next/server";
import { requireApiUser } from "@/server/auth/request";
import { handleRouteError, ok } from "@/server/http";
import { searchCatalogProducts } from "@/server/services";
import { searchCatalogInput } from "@/server/validation";

export const dynamic = "force-dynamic";

/**
 * Authenticated debounced search over the shared NationX master catalog
 * so merchants can pick verified products/services for their storefront.
 */
export async function GET(req: NextRequest) {
  try {
    const guard = await requireApiUser(req);
    if ("response" in guard) return guard.response;

    const sp = req.nextUrl.searchParams;
    const query = searchCatalogInput.parse({
      q: sp.get("q") ?? undefined,
      category_id: sp.get("category_id") ?? undefined,
      limit: sp.get("limit") ?? undefined,
      offset: sp.get("offset") ?? undefined,
    });
    const items = await searchCatalogProducts(guard.caller.db, query);
    return ok({ items });
  } catch (e) {
    return handleRouteError(e);
  }
}
