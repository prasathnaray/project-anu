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
            lower(trim(coalesce(lm.unit_name, ''))) = 'knobology'
            OR lower(trim(coalesce(lm.module_name, ''))) = 'knobology'
            OR lower(trim(coalesce(lm.course_name, ''))) = 'knobology'
          )
          AND lower(trim(coalesce(rd.resource_topic, ''))) = 'imaging modes'
          AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'mindsparks - true / false',
                'mind sparks - true / false',
                'mindsparks - true/false',
                'mindsparks - imaging modes - true / false'
            )
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%true%false%'
            )
          )
    LOOP
        INSERT INTO public.mind_spark_questions
            (resource_id, mindspark_no, question_no, question_type, prompt, options,
             correct_answer, feedback_correct, feedback_wrong, metadata, is_active, updated_at)
        VALUES
            (
                v_res.resource_id,
                1,
                1,
                'TRUE_FALSE',
                'B-mode produces a two-dimensional grayscale image of anatomy.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"A","value":"True","answer":"True"}'::jsonb,
                'Correct! B-mode (Brightness mode) displays a 2D grayscale image representing tissue structures.',
                'Incorrect! B-mode is the standard 2D imaging mode used to visualize anatomical structures.',
                '{"feedback_cases":{"case1":"Correct! B-mode (Brightness mode) displays a 2D grayscale image representing tissue structures.","case2":"Incorrect! B-mode is the standard 2D imaging mode used to visualize anatomical structures."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'TRUE_FALSE',
                'Color Doppler is used to measure tissue density.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"B","value":"False","answer":"False"}'::jsonb,
                'Correct! Color Doppler evaluates blood flow direction and velocity, not tissue density.',
                'Incorrect! Color Doppler assesses blood flow, not tissue characteristics like density.',
                '{"feedback_cases":{"case1":"Correct! Color Doppler evaluates blood flow direction and velocity, not tissue density.","case2":"Incorrect! Color Doppler assesses blood flow, not tissue characteristics like density."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'TRUE_FALSE',
                'M-mode is primarily used to assess motion over time, especially in cardiac imaging.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"A","value":"True","answer":"True"}'::jsonb,
                'Well done! M-mode records motion along a single scan line over time, making it useful in echocardiography.',
                'Not correct! M-mode is specifically designed to evaluate motion, particularly cardiac structures.',
                '{"feedback_cases":{"case1":"Well done! M-mode records motion along a single scan line over time, making it useful in echocardiography.","case2":"Not correct! M-mode is specifically designed to evaluate motion, particularly cardiac structures."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                4,
                'TRUE_FALSE',
                'Spectral Doppler displays blood flow velocity as a waveform over time.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"A","value":"True","answer":"True"}'::jsonb,
                'Excellent! Spectral Doppler shows a graphical waveform representing velocity versus time.',
                'Not quite! Spectral Doppler provides a velocity-time waveform, not just color information.',
                '{"feedback_cases":{"case1":"Excellent! Spectral Doppler shows a graphical waveform representing velocity versus time.","case2":"Not quite! Spectral Doppler provides a velocity-time waveform, not just color information."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                5,
                'TRUE_FALSE',
                '3D ultrasound imaging does not provide volume data.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"B","value":"False","answer":"False"}'::jsonb,
                'Great job! 3D imaging reconstructs volume data to create a three-dimensional representation.',
                'Not correct! 3D ultrasound generates volumetric images rather than just flat 2D slices.',
                '{"feedback_cases":{"case1":"Great job! 3D imaging reconstructs volume data to create a three-dimensional representation.","case2":"Not correct! 3D ultrasound generates volumetric images rather than just flat 2D slices."}}'::jsonb,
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
            is_active = true,
            updated_at = now();
    END LOOP;
END $$;
