CREATE OR REPLACE FUNCTION add_network_notification()
RETURNS trigger AS $$
BEGIN
    -- Insert notification for the target user
    INSERT INTO notifications (sender_id, target_id, risk_type)
    VALUES (NEW.sender_id, NEW.target_id, 'NETWORK_INVITATION');
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if exists
DROP TRIGGER IF EXISTS on_network_created ON networks;

-- Create trigger
CREATE TRIGGER on_network_created
    AFTER INSERT ON networks
    FOR EACH ROW
    EXECUTE FUNCTION add_network_notification();
