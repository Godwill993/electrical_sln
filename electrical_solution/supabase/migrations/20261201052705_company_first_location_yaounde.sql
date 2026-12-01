BEGIN;

ALTER TABLE public.settings
  ALTER COLUMN address SET DEFAULT 'Yaoundé, Cameroun';

UPDATE public.settings
SET address = 'Yaoundé, Cameroun'
WHERE id = 1
  AND address IN (
    'Boulevard de la Liberté, Akwa, Douala, Cameroun',
    'Douala, Cameroun'
  );

ALTER TABLE public.requests
  ALTER COLUMN city SET DEFAULT 'Yaoundé';

COMMIT;
