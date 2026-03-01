-- Run in Supabase SQL Editor
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, email, full_name, plan, credits_remaining, onboarding_complete)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data ->> 'full_name',
    'free',
    10,
    false
  )
  on conflict (id) do nothing;  -- safe to re-run
  return new;
end;
$$ language plpgsql security definer;

create or replace trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
