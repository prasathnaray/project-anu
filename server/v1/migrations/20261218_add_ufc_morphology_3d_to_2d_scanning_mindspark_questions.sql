DO $$
DECLARE
    v_certificate_id uuid := '24d9e2c4-42b0-4133-b801-d8cace4600f5';
    v_res RECORD;
BEGIN
    FOR v_res IN
        SELECT DISTINCT rd.resource_id
        FROM public.resource_data rd
        LEFT JOIN public.learning_module lm ON rd.learning_module_id = lm.learning_module_id
        WHERE (
            lm.certificate_id = v_certificate_id
            OR EXISTS (
                SELECT 1
                FROM public.certification_data cd
                WHERE cd.certificate_id = lm.certificate_id
                  AND lower(trim(coalesce(cd.certificate_name, ''))) = 'ufc'
            )
        )
          AND (
            lower(trim(coalesce(lm.unit_name, ''))) = 'morphology'
            OR lower(trim(coalesce(lm.module_name, ''))) = 'morphology'
            OR lower(trim(coalesce(lm.course_name, ''))) = 'morphology'
          )
          AND lower(trim(coalesce(rd.resource_topic, ''))) = '3d to 2d imaging'
          AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN ('mind sparks - scanning', 'mindsparks - scanning')
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%scanning%'
            )
          )
    LOOP
        INSERT INTO public.mind_spark_questions
            (resource_id, mindspark_no, question_no, question_type, prompt, options,
             correct_answer, feedback_correct, feedback_wrong, metadata, assets, is_active, updated_at)
        VALUES
            (
                v_res.resource_id,
                1,
                1,
                'type1',
                'Identify and obtain the short-axis 2D cross-sectional view of the structures that matches the reference image.',
                '[]'::jsonb,
                '{"answer":"Short-axis 2D cross-sectional view"}'::jsonb,
                'Good job! You have accurately obtained the appropriate 2D image.',
                'Oops! You were unable to position the probe accurately and identify the corresponding 2D image.',
                '{"feedback_cases":{"case1":"Good job! You have accurately obtained the appropriate 2D image.","case2":"Oops! You were unable to position the probe accurately and identify the corresponding 2D image."}}'::jsonb,
                '[]'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'type1',
                'Identify and obtain the short-axis 2D cross-sectional view of the structures that matches the reference image.',
                '[]'::jsonb,
                '{"answer":"Short-axis 2D cross-sectional view"}'::jsonb,
                'Good job! You have accurately obtained the appropriate 2D image.',
                'Oops! You were unable to position the probe accurately and identify the corresponding 2D image.',
                '{"feedback_cases":{"case1":"Good job! You have accurately obtained the appropriate 2D image.","case2":"Oops! You were unable to position the probe accurately and identify the corresponding 2D image."}}'::jsonb,
                '[]'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'type1',
                'Identify and obtain the short-axis 2D cross-sectional view of the structures that matches the reference image.',
                '[]'::jsonb,
                '{"answer":"Short-axis 2D cross-sectional view"}'::jsonb,
                'Good job! You have accurately obtained the appropriate 2D image.',
                'Oops! You were unable to position the probe accurately and identify the corresponding 2D image.',
                '{"feedback_cases":{"case1":"Good job! You have accurately obtained the appropriate 2D image.","case2":"Oops! You were unable to position the probe accurately and identify the corresponding 2D image."}}'::jsonb,
                '[]'::jsonb,
                true,
                now()
            )
        ON CONFLICT (resource_id, mindspark_no, question_no)
        DO UPDATE SET
            question_type = EXCLUDED.question_type,
            prompt = EXCLUDED.prompt,
            options = EXCLUDED.options,
            correct_answer = EXCLUDED.correct_answer,
            feedback_correct = EXCLUDED.feedback_correct,
            feedback_wrong = EXCLUDED.feedback_wrong,
            metadata = EXCLUDED.metadata,
            assets = EXCLUDED.assets,
            is_active = true,
            updated_at = now();
    END LOOP;
END $$;
