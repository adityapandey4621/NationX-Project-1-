-- ============================================================================
-- 024_business_members_and_audit_ui.sql
--   1. Business staff management RPCs (REQ-WRK-03): list, add/update role,
--      and remove manager/employee members (owner or admin only, audited).
--   2. Admin audit log viewer RPC (REQ-ADM-06): read recent audit_logs rows.
-- ============================================================================

-- 1. List members of a shop's business --------------------------------------
CREATE OR REPLACE FUNCTION public.list_business_members(p_shop_id UUID)
RETURNS TABLE (
    user_id    UUID,
    email      TEXT,
    full_name  TEXT,
    role       TEXT,
    created_at TIMESTAMPTZ
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    IF auth.uid() IS NULL OR (NOT public.is_shop_member(p_shop_id) AND NOT public.has_role('admin')) THEN
        RAISE EXCEPTION 'Forbidden' USING ERRCODE = '42501';
    END IF;

    RETURN QUERY
    SELECT
        bm.user_id,
        pr.email,
        pr.full_name,
        bm.role,
        bm.created_at
    FROM public.shops s
    JOIN public.business_members bm ON bm.business_id = s.business_id
    JOIN public.profiles pr ON pr.id = bm.user_id
    WHERE s.id = p_shop_id
    ORDER BY
        CASE bm.role WHEN 'owner' THEN 0 WHEN 'manager' THEN 1 ELSE 2 END,
        bm.created_at ASC;
END;
$$;
REVOKE ALL ON FUNCTION public.list_business_members(UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.list_business_members(UUID) TO authenticated;

-- 2. Add or update a manager/employee on a shop's business -------------------
CREATE OR REPLACE FUNCTION public.add_business_member_by_email(
    p_shop_id UUID,
    p_email   TEXT,
    p_role    TEXT
)
RETURNS UUID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_uid         UUID := auth.uid();
    v_business_id UUID;
    v_is_owner    BOOLEAN;
    v_target      RECORD;
    v_role        TEXT := LOWER(BTRIM(COALESCE(p_role, '')));
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Authentication required' USING ERRCODE = '42501';
    END IF;

    IF v_role NOT IN ('manager', 'employee') THEN
        RAISE EXCEPTION 'Role must be manager or employee' USING ERRCODE = '22023';
    END IF;

    SELECT s.business_id INTO v_business_id
    FROM public.shops s
    WHERE s.id = p_shop_id;

    IF v_business_id IS NULL THEN
        RAISE EXCEPTION 'Shop not found' USING ERRCODE = 'P0002';
    END IF;

    SELECT EXISTS (
        SELECT 1
        FROM public.business_members bm
        JOIN public.profiles pr ON pr.id = bm.user_id
        WHERE bm.business_id = v_business_id
          AND bm.user_id = v_uid
          AND bm.role = 'owner'
          AND pr.is_active = TRUE
    ) INTO v_is_owner;

    IF NOT v_is_owner AND NOT public.has_role('admin') THEN
        RAISE EXCEPTION 'Only the business owner or an admin can manage staff' USING ERRCODE = '42501';
    END IF;

    SELECT id, email, is_active INTO v_target
    FROM public.profiles
    WHERE LOWER(email) = LOWER(BTRIM(COALESCE(p_email, '')));

    IF v_target.id IS NULL THEN
        RAISE EXCEPTION 'No NationX account found with that email' USING ERRCODE = 'P0002';
    END IF;

    IF v_target.is_active IS NOT TRUE THEN
        RAISE EXCEPTION 'Target account is inactive' USING ERRCODE = '22023';
    END IF;

    IF EXISTS (
        SELECT 1 FROM public.business_members
        WHERE business_id = v_business_id AND user_id = v_target.id AND role = 'owner'
    ) THEN
        RAISE EXCEPTION 'Cannot downgrade the business owner' USING ERRCODE = '22023';
    END IF;

    INSERT INTO public.business_members (business_id, user_id, role)
    VALUES (v_business_id, v_target.id, v_role)
    ON CONFLICT (business_id, user_id)
    DO UPDATE SET role = EXCLUDED.role;

    INSERT INTO public.user_roles (user_id, role)
    VALUES (v_target.id, 'merchant')
    ON CONFLICT (user_id, role) DO NOTHING;

    INSERT INTO public.audit_logs (actor_user_id, action, target_table, target_id, metadata)
    VALUES (
        v_uid,
        'business_member.upsert',
        'business_members',
        v_business_id,
        jsonb_build_object('member_user_id', v_target.id, 'role', v_role)
    );

    RETURN v_target.id;
END;
$$;
REVOKE ALL ON FUNCTION public.add_business_member_by_email(UUID, TEXT, TEXT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.add_business_member_by_email(UUID, TEXT, TEXT) TO authenticated;

-- 3. Remove a manager/employee from a shop's business ------------------------
CREATE OR REPLACE FUNCTION public.remove_business_member(
    p_shop_id        UUID,
    p_member_user_id UUID
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $$
DECLARE
    v_uid         UUID := auth.uid();
    v_business_id UUID;
    v_is_owner    BOOLEAN;
    v_deleted     INT;
BEGIN
    IF v_uid IS NULL THEN
        RAISE EXCEPTION 'Authentication required' USING ERRCODE = '42501';
    END IF;

    SELECT s.business_id INTO v_business_id
    FROM public.shops s
    WHERE s.id = p_shop_id;

    IF v_business_id IS NULL THEN
        RAISE EXCEPTION 'Shop not found' USING ERRCODE = 'P0002';
    END IF;

    SELECT EXISTS (
        SELECT 1
        FROM public.business_members bm
        JOIN public.profiles pr ON pr.id = bm.user_id
        WHERE bm.business_id = v_business_id
          AND bm.user_id = v_uid
          AND bm.role = 'owner'
          AND pr.is_active = TRUE
    ) INTO v_is_owner;

    IF NOT v_is_owner AND NOT public.has_role('admin') THEN
        RAISE EXCEPTION 'Only the business owner or an admin can remove staff' USING ERRCODE = '42501';
    END IF;

    IF EXISTS (
        SELECT 1 FROM public.business_members
        WHERE business_id = v_business_id AND user_id = p_member_user_id AND role = 'owner'
    ) THEN
        RAISE EXCEPTION 'Cannot remove the business owner' USING ERRCODE = '22023';
    END IF;

    DELETE FROM public.business_members
    WHERE business_id = v_business_id AND user_id = p_member_user_id;
    GET DIAGNOSTICS v_deleted = ROW_COUNT;

    IF v_deleted > 0 THEN
        INSERT INTO public.audit_logs (actor_user_id, action, target_table, target_id, metadata)
        VALUES (
            v_uid,
            'business_member.remove',
            'business_members',
            v_business_id,
            jsonb_build_object('member_user_id', p_member_user_id)
        );
    END IF;

    RETURN v_deleted > 0;
END;
$$;
REVOKE ALL ON FUNCTION public.remove_business_member(UUID, UUID) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.remove_business_member(UUID, UUID) TO authenticated;

-- 4. Admin Audit Log Viewer RPC (REQ-ADM-06) ---------------------------------
CREATE OR REPLACE FUNCTION public.admin_list_audit_logs(
    p_limit  INT DEFAULT 50,
    p_offset INT DEFAULT 0
)
RETURNS TABLE (
    id            UUID,
    actor_user_id UUID,
    actor_email   TEXT,
    action        TEXT,
    target_table  TEXT,
    target_id     UUID,
    reason        TEXT,
    metadata      JSONB,
    created_at    TIMESTAMPTZ
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
BEGIN
    IF NOT public.has_role('admin') THEN
        RAISE EXCEPTION 'Admin access required' USING ERRCODE = '42501';
    END IF;

    RETURN QUERY
    SELECT
        al.id,
        al.actor_user_id,
        pr.email AS actor_email,
        al.action,
        al.target_table,
        al.target_id,
        al.reason,
        al.metadata,
        al.created_at
    FROM public.audit_logs al
    LEFT JOIN public.profiles pr ON pr.id = al.actor_user_id
    ORDER BY al.created_at DESC
    LIMIT LEAST(GREATEST(COALESCE(p_limit, 50), 1), 100)
    OFFSET GREATEST(COALESCE(p_offset, 0), 0);
END;
$$;
REVOKE ALL ON FUNCTION public.admin_list_audit_logs(INT, INT) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_list_audit_logs(INT, INT) TO authenticated;
