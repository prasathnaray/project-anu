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
          AND lower(trim(coalesce(rd.resource_topic, ''))) = '2d to 3d imaging'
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
             correct_answer, feedback_correct, feedback_wrong, metadata, assets, is_active, updated_at)
        VALUES
            (
                v_res.resource_id,
                1,
                1,
                'type1',
                'Predict the 2D image obtained when the given 3D object is scanned in the transverse orientation.',
                '[{"key":"A","value":"1","text":"Option A","image_url":"https://drive.google.com/thumbnail?id=1wCEIsotw6Q3x5QPqDr1GjvG0lhmCfELB&sz=w1000","image_alt":"ProbeOption1.png","drive_url":"https://drive.google.com/file/d/1wCEIsotw6Q3x5QPqDr1GjvG0lhmCfELB/view?usp=sharing"},{"key":"B","value":"2","text":"Option B","image_url":"https://drive.google.com/thumbnail?id=18vwajHVVTsoCp-gWUK-SROOfJFz_kWnY&sz=w1000","image_alt":"ProbeOption2.png","drive_url":"https://drive.google.com/file/d/18vwajHVVTsoCp-gWUK-SROOfJFz_kWnY/view?usp=sharing"},{"key":"C","value":"3","text":"Option C","image_url":"https://drive.google.com/thumbnail?id=10R_-S1DNfdnOzAXIqdyL-Xddtez5jXJl&sz=w1000","image_alt":"ProbeOption3.png","drive_url":"https://drive.google.com/file/d/10R_-S1DNfdnOzAXIqdyL-Xddtez5jXJl/view?usp=sharing"},{"key":"D","value":"4","text":"Option D","image_url":"https://drive.google.com/thumbnail?id=18ILvc9Kz-l7E_dgVikdqf4vT2Dz5w3Mr&sz=w1000","image_alt":"ProbeOption4.png","drive_url":"https://drive.google.com/file/d/18ILvc9Kz-l7E_dgVikdqf4vT2Dz5w3Mr/view?usp=sharing"}]'::jsonb,
                '{"key":"A","value":"Option A","answer":"A"}'::jsonb,
                'Good! You have correctly identified the correct image.',
                'Not quite! You have selected the wrong image.',
                '{"feedback_cases":{"case1":"Good! You have correctly identified the correct image.","case2":"Not quite! You have selected the wrong image."}}'::jsonb,
                '[]'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'type1',
                'What 2D image is obtained when the given 3D object is scanned in the sagittal orientation?',
                '[{"key":"A","value":"1","text":"Option A","image_url":"https://drive.google.com/thumbnail?id=1M2VIwtwlrGGKgbQcXqbZlC4AV852ZPwD&sz=w1000","image_alt":"ProbeOption1.png","drive_url":"https://drive.google.com/file/d/1M2VIwtwlrGGKgbQcXqbZlC4AV852ZPwD/view?usp=sharing"},{"key":"B","value":"2","text":"Option B","image_url":"https://drive.google.com/thumbnail?id=1zriXB6M0jgYLlTHeNBJ2fm58ibCsMPdV&sz=w1000","image_alt":"ProbeOption2.png","drive_url":"https://drive.google.com/file/d/1zriXB6M0jgYLlTHeNBJ2fm58ibCsMPdV/view?usp=sharing"},{"key":"C","value":"3","text":"Option C","image_url":"https://drive.google.com/thumbnail?id=1hH2ZI5MGwpZ5txJOZS2AM9FvnJ52h5MY&sz=w1000","image_alt":"ProbeOption5.png","drive_url":"https://drive.google.com/file/d/1hH2ZI5MGwpZ5txJOZS2AM9FvnJ52h5MY/view?usp=sharing"},{"key":"D","value":"4","text":"Option D","image_url":"https://drive.google.com/thumbnail?id=1Yj-3M856Cr8HQYeGIuQWk67_bfKkNVNd&sz=w1000","image_alt":"ProbeOption4.png","drive_url":"https://drive.google.com/file/d/1Yj-3M856Cr8HQYeGIuQWk67_bfKkNVNd/view?usp=sharing"}]'::jsonb,
                '{"key":"C","value":"Option C","answer":"C"}'::jsonb,
                'Excellent! You selected the right option.',
                'Not correct! The image you have selected is wrong.',
                '{"feedback_cases":{"case1":"Excellent! You selected the right option.","case2":"Not correct! The image you have selected is wrong."}}'::jsonb,
                '[]'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'type1',
                'Identify the 2D image produced when the given 3D object is scanned in the coronal orientation.',
                '[{"key":"A","value":"1","text":"Option A","image_url":"https://drive.google.com/thumbnail?id=17IocrINu6glTjnXshUyStwn3SCvXmu6W&sz=w1000","image_alt":"ProbeOption6.png","drive_url":"https://drive.google.com/file/d/17IocrINu6glTjnXshUyStwn3SCvXmu6W/view?usp=sharing"},{"key":"B","value":"2","text":"Option B","image_url":"https://drive.google.com/thumbnail?id=1FYKj59Py05f79B2bt_BV9YK6474v3ROX&sz=w1000","image_alt":"ProbeOption7.png","drive_url":"https://drive.google.com/file/d/1FYKj59Py05f79B2bt_BV9YK6474v3ROX/view?usp=sharing"},{"key":"C","value":"3","text":"Option C","image_url":"https://drive.google.com/thumbnail?id=1vFn7anx1Te0dJZH1TSp1Hc__uqiRcBs8&sz=w1000","image_alt":"ProbeOption8.png","drive_url":"https://drive.google.com/file/d/1vFn7anx1Te0dJZH1TSp1Hc__uqiRcBs8/view?usp=sharing"},{"key":"D","value":"4","text":"Option D","image_url":"https://drive.google.com/thumbnail?id=1juilJWUwtSpD0Mqd3UWrZh_NEyf41QIH&sz=w1000","image_alt":"ProbeOption2.png","drive_url":"https://drive.google.com/file/d/1juilJWUwtSpD0Mqd3UWrZh_NEyf41QIH/view?usp=sharing"}]'::jsonb,
                '{"key":"A","value":"Option A","answer":"A"}'::jsonb,
                'Good job! The selection image is correct.',
                'Not correct! The option you have selected is incorrect.',
                '{"feedback_cases":{"case1":"Good job! The selection image is correct.","case2":"Not correct! The option you have selected is incorrect."}}'::jsonb,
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
