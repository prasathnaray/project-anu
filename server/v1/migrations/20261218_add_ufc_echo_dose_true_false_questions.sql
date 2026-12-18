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
            OR lower(trim(coalesce(lm.unit_name, ''))) = 'probe movements'
            OR lower(trim(coalesce(lm.module_name, ''))) = 'probe movements'
            OR lower(trim(coalesce(lm.course_name, ''))) = 'probe movements'
        )
          AND lower(trim(coalesce(rd.resource_topic, ''))) = 'echo dose'
          AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'true or false - probe orientation',
                'true / false',
                'true/false'
            )
            OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%true%false%'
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
                'The notch marker on the ultrasound probe should always correspond to the orientation marker displayed on the ultrasound screen.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"A","value":"True","answer":"True"}'::jsonb,
                'Correct! The probe notch must align with the on-screen orientation marker to maintain proper anatomical direction.',
                'Incorrect! The probe notch and screen marker should correspond to ensure correct image orientation.',
                '{"feedback_cases":{"case1":"Correct! The probe notch must align with the on-screen orientation marker to maintain proper anatomical direction.","case2":"Incorrect! The probe notch and screen marker should correspond to ensure correct image orientation."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'TRUE_FALSE',
                'In a transverse abdominal scan, the probe notch is typically directed toward the patient’s head.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"B","value":"False","answer":"False"}'::jsonb,
                'Correct! In a transverse scan, the probe notch is usually directed toward the patient’s right side.',
                'Incorrect! In a transverse view, the notch typically points toward the patient’s right, not the head.',
                '{"feedback_cases":{"case1":"Correct! In a transverse scan, the probe notch is usually directed toward the patient’s right side.","case2":"Incorrect! In a transverse view, the notch typically points toward the patient’s right, not the head."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'TRUE_FALSE',
                'In a sagittal scan, the probe notch is generally directed toward the patient’s head.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"A","value":"True","answer":"True"}'::jsonb,
                'Correct! In sagittal orientation, the probe notch usually points toward the patient’s head.',
                'Incorrect! In sagittal scans, the notch is typically directed toward the head to maintain proper superior–inferior orientation.',
                '{"feedback_cases":{"case1":"Correct! In sagittal orientation, the probe notch usually points toward the patient’s head.","case2":"Incorrect! In sagittal scans, the notch is typically directed toward the head to maintain proper superior–inferior orientation."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                4,
                'TRUE_FALSE',
                'Changing the probe orientation does not affect image direction.',
                '[{"key":"A","value":"true","text":"True"},{"key":"B","value":"false","text":"False"}]'::jsonb,
                '{"key":"B","value":"False","answer":"False"}'::jsonb,
                'Correct! Probe orientation directly affects image direction, and the notch marker must be considered.',
                'Incorrect! Probe orientation and notch marker position directly influence image direction.',
                '{"feedback_cases":{"case1":"Correct! Probe orientation directly affects image direction, and the notch marker must be considered.","case2":"Incorrect! Probe orientation and notch marker position directly influence image direction."}}'::jsonb,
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
