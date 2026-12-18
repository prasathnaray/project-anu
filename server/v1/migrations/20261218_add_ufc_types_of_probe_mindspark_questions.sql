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
          AND lower(trim(coalesce(rd.resource_topic, ''))) = 'types of probe'
          AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN ('mind sparks - quiz', 'mindsparks - quiz')
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%quiz%'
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
                'MCQ',
                'Which probe is most commonly used for routine obstetric scanning?',
                '[{"key":"A","value":"1","text":"Linear probe"},{"key":"B","value":"2","text":"Curvilinear probe"},{"key":"C","value":"3","text":"Phased array probe"},{"key":"D","value":"4","text":"Endocavitary probe"}]'::jsonb,
                '{"key":"B","value":"Curvilinear probe","answer":"B. Curvilinear probe"}'::jsonb,
                'Correct! The curvilinear probe provides a wider field of view with good penetration, making it ideal for obstetric imaging.',
                'Not quite. Routine obstetric scans require deeper penetration and a wide field of view, which is best provided by a curvilinear probe.',
                '{"feedback_cases":{"case1":"Correct! The curvilinear probe provides a wider field of view with good penetration, making it ideal for obstetric imaging.","case2":"Not quite. Routine obstetric scans require deeper penetration and a wide field of view, which is best provided by a curvilinear probe."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'MCQ',
                'Which probe is most appropriate for vascular imaging and the evaluation of superficial structures?',
                '[{"key":"A","value":"1","text":"Curvilinear probe"},{"key":"B","value":"2","text":"Phased array probe"},{"key":"C","value":"3","text":"Linear probe"},{"key":"D","value":"4","text":"Transesophageal probe"}]'::jsonb,
                '{"key":"C","value":"Linear probe","answer":"C. Linear probe"}'::jsonb,
                'Correct! Linear probes are suitable for vascular imaging and operate at higher frequencies, providing better imaging of superficial structures.',
                'Incorrect! Superficial structures require high-frequency imaging with better resolution, which is provided by a linear probe.',
                '{"feedback_cases":{"case1":"Correct! Linear probes are suitable for vascular imaging and operate at higher frequencies, providing better imaging of superficial structures.","case2":"Incorrect! Superficial structures require high-frequency imaging with better resolution, which is provided by a linear probe."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'MCQ',
                'Which probe is commonly used for early pregnancy imaging?',
                '[{"key":"A","value":"1","text":"Linear probe"},{"key":"B","value":"2","text":"Endocavitary probe"},{"key":"C","value":"3","text":"Phased array probe"},{"key":"D","value":"4","text":"Curvilinear probe"}]'::jsonb,
                '{"key":"B","value":"Endocavitary probe","answer":"B. Endocavitary probe"}'::jsonb,
                'Correct! Endocavitary probes are specially designed for early pregnancy examination',
                'Incorrect! Early pregnancy imaging requires an endocavitary probe',
                '{"feedback_cases":{"case1":"Correct! Endocavitary probes are specially designed for early pregnancy examination","case2":"Incorrect! Early pregnancy imaging requires an endocavitary probe"}}'::jsonb,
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
