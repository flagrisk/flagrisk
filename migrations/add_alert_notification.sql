CREATE OR REPLACE FUNCTION add_alert_notification()
RETURNS trigger AS $$
BEGIN
    -- Insert notifications for each recipient in the alert
    INSERT INTO notifications (sender_id, target_id, risk_type, alert_id)
    SELECT 
        NEW.creator_id,
        (unnest(NEW.recipients))::uuid as target_id,
        'RISK_FLAG',
        NEW.id
    FROM alert
    WHERE id = NEW.id;
    
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Drop trigger if exists
DROP TRIGGER IF EXISTS on_alert_created ON alert;

-- Create trigger
CREATE TRIGGER on_alert_created
    AFTER INSERT ON alert
    FOR EACH ROW
    EXECUTE FUNCTION add_alert_notification();
