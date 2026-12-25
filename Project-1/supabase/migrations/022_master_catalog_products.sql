-- ============================================================================
-- 022_master_catalog_products.sql
-- Shared Master Catalog of verified products & services across categories
-- (Kirana, Pharmacy, Hardware, Electrical, Salons) so merchants can adopt
-- items in 1 click without duplicating images in Storage, plus indexing fix
-- for shop_products_search_text() (100 -> 500 items).
-- ============================================================================

-- 1. Master Catalog Table ----------------------------------------------------
CREATE TABLE public.catalog_products (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id   UUID REFERENCES public.categories(id) ON DELETE SET NULL,
    slug          TEXT NOT NULL UNIQUE CHECK (char_length(trim(slug)) BETWEEN 1 AND 180),
    name          TEXT NOT NULL CHECK (char_length(trim(name)) BETWEEN 1 AND 160),
    name_te       TEXT CHECK (name_te IS NULL OR char_length(trim(name_te)) BETWEEN 1 AND 160),
    brand         TEXT CHECK (brand IS NULL OR char_length(trim(brand)) <= 80),
    description   TEXT CHECK (description IS NULL OR char_length(description) <= 1000),
    unit          TEXT CHECK (unit IS NULL OR char_length(trim(unit)) <= 30),
    suggested_mrp NUMERIC(10, 2) CHECK (suggested_mrp IS NULL OR (suggested_mrp >= 0 AND suggested_mrp <= 10000000)),
    barcode       TEXT CHECK (barcode IS NULL OR char_length(trim(barcode)) BETWEEN 6 AND 32),
    image_url     TEXT,
    tags          TEXT[] NOT NULL DEFAULT '{}',
    search_text   TEXT GENERATED ALWAYS AS (
        TRIM(
            name || ' ' ||
            COALESCE(name_te, '') || ' ' ||
            COALESCE(brand, '') || ' ' ||
            COALESCE(unit, '') || ' ' ||
            COALESCE(barcode, '')
        )
    ) STORED,
    is_active     BOOLEAN NOT NULL DEFAULT TRUE,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE UNIQUE INDEX idx_catalog_products_barcode
    ON public.catalog_products (barcode)
    WHERE barcode IS NOT NULL;

CREATE INDEX idx_catalog_products_category_active
    ON public.catalog_products (category_id, name)
    WHERE is_active;

CREATE INDEX idx_catalog_products_search_trgm
    ON public.catalog_products USING gin (search_text gin_trgm_ops);

CREATE TRIGGER trg_catalog_products_updated_at
    BEFORE UPDATE ON public.catalog_products
    FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- RLS & Least-Privilege Grants
ALTER TABLE public.catalog_products ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.catalog_products FROM PUBLIC, anon, authenticated;
GRANT SELECT ON TABLE public.catalog_products TO anon, authenticated;

CREATE POLICY catalog_products_read_active ON public.catalog_products
    FOR SELECT TO anon, authenticated
    USING (is_active = TRUE OR public.has_role('admin'));

CREATE POLICY catalog_products_admin_all ON public.catalog_products
    FOR ALL TO authenticated
    USING (public.has_role('admin'))
    WITH CHECK (public.has_role('admin'));

-- 2. Link storefront_products -> catalog_products ---------------------------
ALTER TABLE public.storefront_products
    ADD COLUMN IF NOT EXISTS catalog_product_id UUID REFERENCES public.catalog_products(id) ON DELETE SET NULL;

CREATE INDEX IF NOT EXISTS idx_storefront_products_catalog_id
    ON public.storefront_products (catalog_product_id)
    WHERE catalog_product_id IS NOT NULL;

CREATE UNIQUE INDEX IF NOT EXISTS idx_storefront_products_shop_catalog_unique
    ON public.storefront_products (shop_id, catalog_product_id)
    WHERE catalog_product_id IS NOT NULL;

-- 3. Search Master Catalog RPC -----------------------------------------------
CREATE OR REPLACE FUNCTION public.search_catalog_products(
    p_query       TEXT DEFAULT NULL,
    p_category_id UUID DEFAULT NULL,
    p_limit       INT DEFAULT 24,
    p_offset      INT DEFAULT 0
)
RETURNS TABLE (
    id            UUID,
    category_id   UUID,
    category_name TEXT,
    slug          TEXT,
    name          TEXT,
    name_te       TEXT,
    brand         TEXT,
    description   TEXT,
    unit          TEXT,
    suggested_mrp NUMERIC,
    barcode       TEXT,
    image_url     TEXT
)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, extensions
AS $$
    WITH q AS (
        SELECT NULLIF(TRIM(COALESCE(p_query, '')), '') AS needle
    )
    SELECT
        cp.id,
        cp.category_id,
        c.name AS category_name,
        cp.slug,
        cp.name,
        cp.name_te,
        cp.brand,
        cp.description,
        cp.unit,
        cp.suggested_mrp,
        cp.barcode,
        cp.image_url
    FROM public.catalog_products cp
    LEFT JOIN public.categories c ON c.id = cp.category_id
    CROSS JOIN q
    WHERE cp.is_active = TRUE
      AND (p_category_id IS NULL OR cp.category_id = p_category_id)
      AND (
          q.needle IS NULL
          OR cp.search_text ILIKE '%' || q.needle || '%'
          OR cp.search_text % q.needle
      )
    ORDER BY
        CASE WHEN q.needle IS NULL THEN 0
             WHEN cp.name ILIKE q.needle || '%' THEN 0
             WHEN cp.search_text ILIKE '%' || q.needle || '%' THEN 1
             ELSE 2
        END,
        CASE WHEN q.needle IS NOT NULL THEN similarity(cp.search_text, q.needle) ELSE 0 END DESC,
        (cp.image_url IS NOT NULL) DESC,
        cp.name ASC
    LIMIT LEAST(GREATEST(COALESCE(p_limit, 24), 1), 60)
    OFFSET GREATEST(COALESCE(p_offset, 0), 0);
$$;
REVOKE ALL ON FUNCTION public.search_catalog_products(TEXT, UUID, INT, INT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.search_catalog_products(TEXT, UUID, INT, INT) TO authenticated;

-- 4. One-Click Adopt Master Catalog Product into a Shop ----------------------
CREATE OR REPLACE FUNCTION public.adopt_catalog_product(
    p_shop_id            UUID,
    p_catalog_product_id UUID,
    p_price              NUMERIC DEFAULT NULL,
    p_mrp                NUMERIC DEFAULT NULL,
    p_stock_status       TEXT DEFAULT 'call_to_confirm'
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_uid        UUID := auth.uid();
    v_active     BOOLEAN;
    v_existing   UUID;
    v_cat        RECORD;
    v_product_id UUID;
    v_status     TEXT := COALESCE(NULLIF(TRIM(p_stock_status), ''), 'call_to_confirm');
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Authentication required' USING ERRCODE = '42501';
    END IF;

    SELECT is_active INTO v_active FROM public.profiles WHERE id = v_uid;
    IF COALESCE(v_active, FALSE) IS FALSE THEN
        RAISE EXCEPTION 'Account is inactive' USING ERRCODE = '42501';
    END IF;

    IF NOT public.is_shop_manager(p_shop_id) THEN
        RAISE EXCEPTION 'Forbidden' USING ERRCODE = '42501';
    END IF;

    IF v_status NOT IN ('in_stock', 'call_to_confirm', 'out_of_stock') THEN
        RAISE EXCEPTION 'Invalid stock status' USING ERRCODE = '22023';
    END IF;

    IF p_price IS NOT NULL AND p_mrp IS NOT NULL AND p_mrp < p_price THEN
        RAISE EXCEPTION 'MRP cannot be lower than selling price' USING ERRCODE = '22023';
    END IF;

    SELECT id INTO v_existing
    FROM public.storefront_products
    WHERE shop_id = p_shop_id AND catalog_product_id = p_catalog_product_id;

    IF v_existing IS NOT NULL THEN
        RETURN v_existing;
    END IF;

    SELECT id, name, name_te, description, unit, image_url
    INTO v_cat
    FROM public.catalog_products
    WHERE id = p_catalog_product_id AND is_active = TRUE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Catalog item not found' USING ERRCODE = 'P0002';
    END IF;

    INSERT INTO public.storefront_products (
        shop_id,
        catalog_product_id,
        name,
        name_te,
        description,
        price,
        mrp,
        unit,
        stock_status,
        stock_confirmed_at,
        image_url,
        is_published
    ) VALUES (
        p_shop_id,
        v_cat.id,
        v_cat.name,
        v_cat.name_te,
        v_cat.description,
        p_price,
        p_mrp,
        v_cat.unit,
        v_status,
        CASE WHEN v_status = 'call_to_confirm' THEN NULL ELSE NOW() END,
        v_cat.image_url,
        TRUE
    )
    RETURNING id INTO v_product_id;

    RETURN v_product_id;
END;
$$;
REVOKE ALL ON FUNCTION public.adopt_catalog_product(UUID, UUID, NUMERIC, NUMERIC, TEXT) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.adopt_catalog_product(UUID, UUID, NUMERIC, NUMERIC, TEXT) TO authenticated;

-- 5. Fix shop_products_search_text() limit (100 -> 500) ----------------------
CREATE OR REPLACE FUNCTION public.shop_products_search_text(p_shop_id UUID)
RETURNS TEXT
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT COALESCE(STRING_AGG(CONCAT_WS(' ', x.name, x.name_te), ' '), '')
    FROM (
        SELECT p.name, p.name_te
        FROM public.storefront_products p
        WHERE p.shop_id = p_shop_id AND p.is_published
        ORDER BY p.display_order, p.created_at
        LIMIT 500
    ) x;
$$;
REVOKE ALL ON FUNCTION public.shop_products_search_text(UUID) FROM PUBLIC, anon, authenticated;
