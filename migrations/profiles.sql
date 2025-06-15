/* Create profile table */

CREATE TABLE profiles (
    id UUID PRIMARY KEY,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    phone TEXT,
    email TEXT NOT NULL
);

-- inserts a row into profiles
create function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  insert into profiles (id, phone, email)
  values (new.id, new.raw_user_meta_data ->> 'phone', new.email);
  return new;
end;
$$;
-- Drop trigger if exists
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;

-- trigger the function every time a user is created
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();


-- create a function to update the profile table when the user is updated
create function public.handle_update_user()
returns trigger
language plpgsql
security definer set search_path = ''
as $$
begin
  update profiles set phone = new.raw_user_meta_data ->> 'phone', email = new.email where id = new.id;
  return new;
end;
$$;

-- push existing users to the profile table
insert into profiles (id, phone, email)
select id, raw_user_meta_data ->> 'phone', email from auth.users;
