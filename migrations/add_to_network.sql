CREATE OR REPLACE FUNCTION add_to_network(email_or_phone text)
RETURNS text AS $$
DECLARE
    user_id uuid;
BEGIN
    -- Check if the user exists in the profiles table
    SELECT id INTO user_id
    FROM public.profiles
    WHERE email = email_or_phone OR phone = email_or_phone
    LIMIT 1;

    IF user_id IS NOT NULL THEN
        -- Add entry to networks table with status pending
        INSERT INTO public.networks (user_id, status)
        VALUES (user_id, 'PENDING');

        RETURN 'User added to network with status pending';
    ELSE
        RAISE EXCEPTION 'Unable to find user';
    END IF;
END;
$$ LANGUAGE plpgsql;