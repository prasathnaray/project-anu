ALTER TABLE public.resource_data
    ADD COLUMN IF NOT EXISTS is_hidden boolean NOT NULL DEFAULT false;

DO $$
DECLARE
    v_certificate_id uuid := '24d9e2c4-42b0-4133-b801-d8cace4600f5';
BEGIN
    UPDATE public.resource_data rd
    SET is_hidden = true
    FROM public.learning_module lm
    WHERE rd.learning_module_id = lm.learning_module_id
      AND (
        lm.certificate_id = v_certificate_id
        OR EXISTS (
          SELECT 1
          FROM public.certification_data cd
          WHERE cd.certificate_id = lm.certificate_id
            AND lower(trim(coalesce(cd.certificate_name, ''))) = lower('UFC')
        )
      )
      AND (
        lower(trim(coalesce(lm.course_name, ''))) = lower('Probe Movements')
        OR lower(trim(coalesce(lm.module_name, ''))) = lower('Probe Movements')
        OR lower(trim(coalesce(lm.unit_name, ''))) = lower('Probe Movements')
      )
      AND lower(trim(coalesce(rd.resource_topic, ''))) = lower('Probe movements')
      AND regexp_replace(lower(coalesce(rd.resource_name, '')), '[^a-z0-9]+', '', 'g') IN (
        'mindsparksprobemovement',
        'mindsparksprobemovements',
        'minsparksprobemovement',
        'minsparksprobemovements'
      );
END $$;
