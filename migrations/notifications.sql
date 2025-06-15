CREATE TABLE notifications (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    sender_id uuid REFERENCES public.profiles(id) NOT NULL,
    target_id uuid REFERENCES public.profiles(id) NOT NULL,
    created_at timestamptz DEFAULT now() NOT NULL,
    risk_type text NOT NULL
);

ALTER TABLE notifications
ADD COLUMN alert_id uuid REFERENCES public.alert(id);