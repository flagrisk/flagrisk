create or replace function add_panic_notification (lat double precision, lng double precision) RETURNS void LANGUAGE sql as $$
  INSERT INTO notifications (sender_id, target_id, notification_type, position)
  SELECT
    auth.uid() as sender_id,
    ul.user_id as target_id,
    'PANIC_SITUATION' as notification_type,
    json_build_object('lat', lat, 'lng', lng) as position
  FROM user_localization ul
  WHERE
    ST_DWithin(
      ST_SetSRID(ul.location::geometry, 4326),
      ST_SetSRID(ST_MakePoint(lng, lat), 4326),
      5000 -- 5km radius in meters
    )
    AND ul.user_id <> auth.uid()
$$;