-- YFIT: optional organizational category for medication, supplement/vitamin, peptide.
-- PREPARED ONLY. Apply to the existing YFIT Supabase project before releasing this UI.
-- Additive: no default/backfill, no dose, ingredient, weekday or history changes.
BEGIN;

ALTER TABLE public.user_medications ADD COLUMN IF NOT EXISTS category text;

DO $migration$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_attribute
    WHERE attrelid = 'public.user_medications'::regclass
      AND attname = 'category'
      AND NOT attisdropped
      AND atttypid = 'text'::regtype
  ) THEN
    RAISE EXCEPTION 'user_medications.category has an incompatible type; expected text';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = 'public.user_medications'::regclass
      AND conname = 'user_medications_category_check'
  ) THEN
    ALTER TABLE public.user_medications
      ADD CONSTRAINT user_medications_category_check
      CHECK (category IS NULL OR category IN ('medication', 'supplement', 'peptide')) NOT VALID;
  END IF;
END;
$migration$;

COMMENT ON COLUMN public.user_medications.category IS
  'Optional organizational category: medication, supplement, peptide. NULL uses legacy is_supplement=true for supplement, otherwise medication. New clients also write is_supplement=true only for supplement. Category is not clinical classification, clearance or dosing advice. Older clients cannot distinguish peptide.';

-- Preserve is_supplement for legacy clients. Do not drop the new column to roll back
-- a UI release: that would lose user category choices. No RLS or permissions changes.
NOTIFY pgrst, 'reload schema';
COMMIT;
