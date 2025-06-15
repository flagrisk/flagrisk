CREATE TABLE notifications (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    sender_id uuid REFERENCES public.profiles(id),
    created_at timestamptz DEFAULT now(),
    risk_type text NOT NULL
);
