-- ============================================================================
-- 023_security_hardening.sql
-- Phase 2 Security & Integrity Hardening:
--   1. Enforce profiles.is_active = TRUE in all RLS helper predicates so
--      deactivated users lose DB/RPC access immediately.
--   2. Lock storefronts.supported_actions against 'order' when ordering_enabled
--      is FALSE, and standardize current_user checks in guard_storefront_update().
--   3. Pin search_path on remaining trigger/helper functions.
--   4. Harden Storage path traversal checks and add admin moderation delete.
--   5. Revoke PUBLIC execute on post-008 public functions.
-- ============================================================================

-- 1. Deactivated-user enforcement in RLS helper predicates -------------------
CREATE OR REPLACE FUNCTION public.has_role(p_role TEXT)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.user_roles ur
        JOIN public.profiles pr ON pr.id = ur.user_id
        WHERE ur.user_id = auth.uid()
          AND ur.role = p_role
          AND pr.is_active = TRUE
    );
$$;

CREATE OR REPLACE FUNCTION public.is_business_member(p_business_id UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.business_members bm
        JOIN public.profiles pr ON pr.id = bm.user_id
        WHERE bm.business_id = p_business_id
          AND bm.user_id = auth.uid()
          AND pr.is_active = TRUE
    );
$$;

CREATE OR REPLACE FUNCTION public.is_shop_member(p_shop_id UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.shops s
        JOIN public.business_members bm ON bm.business_id = s.business_id
        JOIN public.profiles pr ON pr.id = bm.user_id
        WHERE s.id = p_shop_id
          AND bm.user_id = auth.uid()
          AND pr.is_active = TRUE
    );
$$;

CREATE OR REPLACE FUNCTION public.is_business_manager(p_business_id UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.business_members bm
        JOIN public.profiles pr ON pr.id = bm.user_id
        WHERE bm.business_id = p_business_id
          AND bm.user_id = auth.uid()
          AND bm.role IN ('owner', 'manager')
          AND pr.is_active = TRUE
    );
$$;

CREATE OR REPLACE FUNCTION public.is_shop_manager(p_shop_id UUID)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT EXISTS (
        SELECT 1
        FROM public.shops s
        JOIN public.business_members bm ON bm.business_id = s.business_id
        JOIN public.profiles pr ON pr.id = bm.user_id
        WHERE s.id = p_shop_id
          AND bm.user_id = auth.uid()
          AND bm.role IN ('owner', 'manager')
          AND pr.is_active = TRUE
    );
$$;

-- 2. Lock storefronts.supported_actions & pin search_path on guard -----------
CREATE OR REPLACE FUNCTION public.guard_storefront_update()
RETURNS TRIGGER
LANGUAGE plpgsql
SET search_path = ''
AS $$
BEGIN
    IF current_user IN ('anon', 'authenticated') AND NOT public.has_role('admin') THEN
        IF NEW.shop_id IS DISTINCT FROM OLD.shop_id
           OR NEW.slug IS DISTINCT FROM OLD.slug
           OR NEW.is_published IS DISTINCT FROM OLD.is_published
           OR NEW.visibility_status IS DISTINCT FROM OLD.visibility_status
           OR NEW.visibility_reason IS DISTINCT FROM OLD.visibility_reason
           OR NEW.visibility_changed_at IS DISTINCT FROM OLD.visibility_changed_at
           OR NEW.visibility_changed_by IS DISTINCT FROM OLD.visibility_changed_by
           OR NEW.ordering_enabled IS DISTINCT FROM OLD.ordering_enabled
           OR NEW.template_name IS DISTINCT FROM OLD.template_name
           OR NEW.is_sample IS DISTINCT FROM OLD.is_sample THEN
            RAISE EXCEPTION 'platform-controlled storefront fields are admin-only'
                USING ERRCODE = 'insufficient_privilege';
        END IF;

        IF NOT OLD.ordering_enabled AND 'order' = ANY(NEW.supported_actions) THEN
            RAISE EXCEPTION 'ordering action cannot be enabled until ordering is active for this storefront'
                USING ERRCODE = 'insufficient_privilege';
        END IF;
    END IF;
    RETURN NEW;
END;
$$;

-- 3. Pin search_path on remaining trigger & helper functions -----------------
ALTER FUNCTION public.set_updated_at() SET search_path = '';
ALTER FUNCTION public.enforce_audit_immutability() SET search_path = '';
ALTER FUNCTION public.guard_profile_update() SET search_path = '';
ALTER FUNCTION public.guard_application_update() SET search_path = '';
ALTER FUNCTION public.guard_shop_update() SET search_path = '';
ALTER FUNCTION public.product_stamp_stock() SET search_path = '';
ALTER FUNCTION public.product_guard() SET search_path = '';
ALTER FUNCTION public.product_effective_stock(TEXT, TIMESTAMPTZ) SET search_path = '';
ALTER FUNCTION public.hmf_enforce_throttle() SET search_path = '';
ALTER FUNCTION public.attribute_options_valid(TEXT[]) SET search_path = '';

-- 4. Harden Storage path checks & add admin moderation delete ----------------
CREATE OR REPLACE FUNCTION public.storage_path_is_managed_shop(p_name TEXT)
RETURNS BOOLEAN
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = ''
AS $$
    SELECT CASE
        WHEN p_name IS NOT NULL
         AND p_name NOT LIKE '%..%'
         AND ARRAY_LENGTH(STRING_TO_ARRAY(p_name, '/'), 1) >= 2
         AND (STRING_TO_ARRAY(p_name, '/'))[1] ~ '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
        THEN public.is_shop_manager(((STRING_TO_ARRAY(p_name, '/'))[1])::UUID)
        ELSE FALSE
    END;
$$;

DROP POLICY IF EXISTS kyc_insert_own ON storage.objects;
CREATE POLICY kyc_insert_own ON storage.objects FOR INSERT TO authenticated
    WITH CHECK (
        bucket_id = 'private-merchant-kyc'
        AND name NOT LIKE '%..%'
        AND ARRAY_LENGTH(STRING_TO_ARRAY(name, '/'), 1) >= 3
        AND (STRING_TO_ARRAY(name, '/'))[1] = auth.uid()::TEXT
    );

DROP POLICY IF EXISTS storefront_assets_admin_delete ON storage.objects;
CREATE POLICY storefront_assets_admin_delete ON storage.objects FOR DELETE TO authenticated
    USING (bucket_id = 'public-storefront-assets' AND public.has_role('admin'));

-- 5. Revoke PUBLIC execute on post-008 functions -----------------------------
REVOKE ALL ON FUNCTION public.nearest_pincodes(DOUBLE PRECISION, DOUBLE PRECISION, INT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.product_effective_stock(TEXT, TIMESTAMPTZ) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.search_products(TEXT, UUID, UUID, TEXT, INT, INT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.recent_public_products(UUID, INT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.community_stats() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.record_storefront_event(TEXT, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.join_area_waitlist(UUID, UUID, TEXT, TEXT, BOOLEAN) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.leave_area_waitlist(UUID, TEXT) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.waitlist_demand() FROM PUBLIC;
