CREATE OR REPLACE FUNCTION add_to_network(email_or_phone text)
RETURNS void AS $$
DECLARE
    current_user_id uuid := (SELECT auth.uid());
    target_user_id uuid;
BEGIN
    SELECT id INTO target_user_id
    FROM profiles
    WHERE email ILIKE email_or_phone OR phone ILIKE email_or_phone
    LIMIT 1;

    IF target_user_id IS NULL THEN
        RAISE EXCEPTION 'User not found' USING ERRCODE = 'NF001';
    END IF;

    IF current_user_id = target_user_id THEN
        RAISE EXCEPTION 'Cannot add yourself' USING ERRCODE = 'CF001';
    END IF;

    -- You can optionally keep your existence check here
    IF EXISTS (
        SELECT 1 FROM networks
        WHERE (sender_id = current_user_id AND target_id = target_user_id)
           OR (sender_id = target_user_id AND target_id = current_user_id)
    ) THEN
        RAISE EXCEPTION 'Already connected or invited' USING ERRCODE = 'CF002';
    END IF;

    -- Attempt insert and catch unique violation
    BEGIN
        INSERT INTO networks (sender_id, target_id, status)
        VALUES (current_user_id, target_user_id, 'PENDING');
    EXCEPTION WHEN unique_violation THEN
        -- Raise your own error code on duplicate insert
        RAISE EXCEPTION 'Already connected or invited' USING ERRCODE = 'CF002';
    END;
END;
$$ LANGUAGE plpgsql;
