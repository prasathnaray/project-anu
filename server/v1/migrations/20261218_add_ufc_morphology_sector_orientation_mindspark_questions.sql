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
          AND lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%image formation%sector orientation%'
          AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'mind sparks - mcqs',
                'mind sparks - mcq',
                'mindsparks - mcqs',
                'mindsparks - mcq',
                'mind sparks - quiz',
                'mindsparks - quiz'
            )
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mcq%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%quiz%'
                )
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
                'How is an image created on the ultrasound monitor?',
                '[{"key":"A","value":"1","text":"Option A","image_url":"https://drive.google.com/thumbnail?id=1dVuMZHnpWcibBnS8XeqK5-b9cbrL-C5P&sz=w1000","image_alt":"OptionA.png","drive_url":"https://drive.google.com/file/d/1dVuMZHnpWcibBnS8XeqK5-b9cbrL-C5P/view?usp=sharing"},{"key":"B","value":"2","text":"Option B","image_url":"https://drive.google.com/thumbnail?id=1qKx2JE5fsMCbQAjmZJlREnJ4D5E0tKmG&sz=w1000","image_alt":"OptionB.png","drive_url":"https://drive.google.com/file/d/1qKx2JE5fsMCbQAjmZJlREnJ4D5E0tKmG/view?usp=sharing"},{"key":"C","value":"3","text":"Option C","image_url":"https://drive.google.com/thumbnail?id=1PmfIWwoJdecM-gntjvGl9WrQ3pJ-x3sL&sz=w1000","image_alt":"OptionC.png","drive_url":"https://drive.google.com/file/d/1PmfIWwoJdecM-gntjvGl9WrQ3pJ-x3sL/view?usp=sharing"},{"key":"D","value":"4","text":"Option D","image_url":"https://drive.google.com/thumbnail?id=1nz0e9ojIaXpMZR4mpZAQI3Kt35FD4tO0&sz=w1000","image_alt":"OptionD.png","drive_url":"https://drive.google.com/file/d/1nz0e9ojIaXpMZR4mpZAQI3Kt35FD4tO0/view?usp=sharing"}]'::jsonb,
                '{"key":"A","value":"Option A","answer":"option A"}'::jsonb,
                'Correct! You found the right sector image.',
                'Incorrect! The image you have selected is not the appropriate sector orientation image.',
                '{"feedback_cases":{"case1":"Correct! You found the right sector image.","case2":"Incorrect! The image you have selected is not the appropriate sector orientation image."}}'::jsonb,
                '[]'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'MCQ',
                'Tap on the sides(A, B, C, D), which indicate the left side of the patient in the given Ultrasound sector image',
                '[{"key":"A","value":"1","text":"A"},{"key":"B","value":"2","text":"B"},{"key":"C","value":"3","text":"C"},{"key":"D","value":"4","text":"D"}]'::jsonb,
                '{"answer":""}'::jsonb,
                'Good! You appropriately identified the left side of the patient.',
                'Incorrect! The selected side is not the appropriate patient’s left side.',
                '{"feedback_cases":{"case1":"Good! You appropriately identified the left side of the patient.","case2":"Incorrect! The selected side is not the appropriate patient’s left side."}}'::jsonb,
                '[{"type":"image","source":"question_image","name":"Qn2.png","alt":"Qn2.png","url":"https://drive.google.com/thumbnail?id=1D3JlSmX0h6PSm22gLcropB_JXZaEwOuf&sz=w1000","drive_url":"https://drive.google.com/file/d/1D3JlSmX0h6PSm22gLcropB_JXZaEwOuf/view?usp=sharing"}]'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'MCQ',
                'If a structure is located close to the transducer, on which side of the ultrasound image will it appear?',
                '[{"key":"A","value":"1","text":"Bottom of the screen"},{"key":"B","value":"2","text":"Right side of the screen"},{"key":"C","value":"3","text":"Top of the screen"},{"key":"D","value":"4","text":"Left side of the screen"}]'::jsonb,
                '{"key":"C","value":"Top of the screen","answer":"C Top of the screen"}'::jsonb,
                'Correct! You have selected the right answer.',
                'Incorrect! The answer is Top of the screen.',
                '{"feedback_cases":{"case1":"Correct! You have selected the right answer.","case2":"Incorrect! The answer is Top of the screen."}}'::jsonb,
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
