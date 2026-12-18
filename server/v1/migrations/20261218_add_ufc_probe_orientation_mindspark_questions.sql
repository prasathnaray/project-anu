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
          AND lower(trim(coalesce(rd.resource_topic, ''))) = 'probe orientation'
          AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN ('mind sparks - picture pick', 'mindsparks - picture pick')
            OR (
                (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
                AND lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%picture pick%'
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
                'type1',
                'Identify the correct notch marker in the ultrasound image.',
                '[{"key":"A","value":"1","text":"Image A","image_url":"https://drive.google.com/thumbnail?id=1Tb7u_aRbb7iaJ97vU93oJmufOGiJLUU3&sz=w1000","image_alt":"PO 1.JPG","drive_url":"https://drive.google.com/file/d/1Tb7u_aRbb7iaJ97vU93oJmufOGiJLUU3/view?usp=drive_link"},{"key":"B","value":"2","text":"Image B","image_url":"https://drive.google.com/thumbnail?id=1faNTyJWGGIb6mp5O8C8JOiAucHE6xl25&sz=w1000","image_alt":"PO 2.jpg","drive_url":"https://drive.google.com/file/d/1faNTyJWGGIb6mp5O8C8JOiAucHE6xl25/view?usp=drive_link"},{"key":"C","value":"3","text":"Image C","image_url":"https://drive.google.com/thumbnail?id=14jO-NOjiK3v8m_c1NP8xU1r-p7j5RjfT&sz=w1000","image_alt":"PO 3.jpg","drive_url":"https://drive.google.com/file/d/14jO-NOjiK3v8m_c1NP8xU1r-p7j5RjfT/view?usp=drive_link"},{"key":"D","value":"4","text":"Image D","image_url":"https://drive.google.com/thumbnail?id=19OsCJ8AdfNUvxxUdqtmdz-9r7tfvMRlE&sz=w1000","image_alt":"PO 4.jpg","drive_url":"https://drive.google.com/file/d/19OsCJ8AdfNUvxxUdqtmdz-9r7tfvMRlE/view?usp=drive_link"}]'::jsonb,
                '{"key":"B","value":"Image B","answer":"Image B"}'::jsonb,
                'Good! You have identified the image with the correct notch marker',
                'Incorrect! You have selected the image with an incorrect notch marker.',
                '{"feedback_cases":{"case1":"Good! You have identified the image with the correct notch marker","case2":"Incorrect! You have selected the image with an incorrect notch marker."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'MATCHING',
                'Identify the given probe orientation and drop the correct option',
                '[{"key":"A","value":"1","text":"Coronal"},{"key":"B","value":"2","text":"Sagittal"},{"key":"C","value":"3","text":"Transverse"}]'::jsonb,
                '{"answer":""}'::jsonb,
                'Good job! You correctly identified the plane.',
                'That’s not correct!',
                '{"feedback_cases":{"case1":"Good job! You correctly identified the plane.","case2":"That’s not correct!"}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'MCQ',
                'Identify the direction the notch is pointing when the probe is in the transverse orientation, as shown.',
                '[{"key":"A","value":"1","text":"Maternal head"},{"key":"B","value":"2","text":"Maternal right"},{"key":"C","value":"3","text":"Maternal Left"}]'::jsonb,
                '{"key":"B","value":"Maternal Right","answer":"b. Maternal Right"}'::jsonb,
                E'Correct!\nThe notch is oriented toward the maternal right in the transverse plane',
                E'Incorrect!\nThe notch is actually pointing toward the maternal right in this transverse view.',
                '{"feedback_cases":{"case1":"Correct!\nThe notch is oriented toward the maternal right in the transverse plane","case2":"Incorrect!\nThe notch is actually pointing toward the maternal right in this transverse view."}}'::jsonb,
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
