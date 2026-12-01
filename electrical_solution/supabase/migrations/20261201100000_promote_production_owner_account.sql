BEGIN;

DO $$
DECLARE
  owner_user_id UUID;
BEGIN
  SELECT id
  INTO owner_user_id
  FROM auth.users
  WHERE lower(email) = lower('njibruligsche@gmail.com')
  LIMIT 1;

  IF owner_user_id IS NULL THEN
    RAISE EXCEPTION
      'Create the owner account in Supabase Authentication before applying this migration.';
  END IF;

  INSERT INTO public.profiles (id, email, name, role)
  SELECT
    id,
    email,
    COALESCE(NULLIF(raw_user_meta_data ->> 'name', ''), 'Owner'),
    'owner'
  FROM auth.users
  WHERE id = owner_user_id
  ON CONFLICT (id) DO UPDATE
  SET email = EXCLUDED.email,
      role = 'owner',
      updated_at = NOW();
END;
$$;

COMMIT;
