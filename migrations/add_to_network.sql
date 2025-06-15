CREATE OR REPLACE FUNCTION add_to_network(email_or_phone text)
RETURNS text AS $$
DECLARE
    sender_id uuid := (SELECT auth.uid()); -- Get the authenticated user's ID
BEGIN
    -- Check if the user exists in the profiles table with case-insensitive search
    IF EXISTS (
        SELECT 1
        FROM profiles
        WHERE email ILIKE email_or_phone OR phone ILIKE email_or_phone
        LIMIT 1
    ) THEN
        -- Add entry to networks table with status pending
        INSERT INTO networks (sender_id, target_id, status)
        VALUES (sender_id, (SELECT id FROM profiles WHERE email ILIKE email_or_phone OR phone ILIKE email_or_phone LIMIT 1), 'PENDING');

        RETURN 'User added to network with status pending';
    ELSE
        RAISE EXCEPTION 'Unable to find user';
    END IF;
END;
$$ LANGUAGE plpgsql;