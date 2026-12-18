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
          AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'mind sparks - anatomical plane - quiz',
                'mindsparks - anatomical plane - quiz',
                'mindsparks - drag & drop'
            )
            OR (
                (
                    lower(trim(coalesce(rd.resource_topic, ''))) ILIKE '%anatom%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%anatomical plane%'
                )
                AND (
                    lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mind spark%'
                    OR lower(trim(coalesce(rd.resource_name, ''))) ILIKE '%mindspark%'
                )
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
                'MATCHING',
                'Drag and drop the correct anatomical planes',
                '[{"key":"A","value":"1","text":"Transverse Plane"},{"key":"B","value":"2","text":"Coronal Plane"},{"key":"C","value":"3","text":"Sagittal Plane"}]'::jsonb,
                '{"answer":"Transverse Plane, Coronal Plane, Sagittal Plane","matches":["Transverse Plane","Coronal Plane","Sagittal Plane"]}'::jsonb,
                E'All three anatomical planes have been placed accurately.\nYour selections correctly correspond to the transverse, coronal, and sagittal planes shown in the image.',
                E'None of the planes are matched correctly.\nYour selections did not match the transverse, coronal, and sagittal planes shown in the image.',
                '{"feedback_cases":{"case1":"All three anatomical planes have been placed accurately.\nYour selections correctly correspond to the transverse, coronal, and sagittal planes shown in the image.","case2":"You’ve placed one plane correctly, but two labels are incorrect. Review the annotated reference to identify the mismatched planes and clearly understand the anatomical planes.","case3":"Some of the planes are matched correctly, Review the annotated reference to identify the mismatched planes and clearly understand the anatomical planes","case4":"None of the planes are matched correctly.\nYour selections did not match the transverse, coronal, and sagittal planes shown in the image."},"feedback_wrong_cases":{"case2":"You’ve placed one plane correctly, but two labels are incorrect. Review the annotated reference to identify the mismatched planes and clearly understand the anatomical planes.","case3":"Some of the planes are matched correctly, Review the annotated reference to identify the mismatched planes and clearly understand the anatomical planes","case4":"None of the planes are matched correctly.\nYour selections did not match the transverse, coronal, and sagittal planes shown in the image."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'MATCHING',
                'Match the given anatomical planes of the spine using a drag-and-drop activity.',
                '[{"key":"A","value":"1","text":"Transverse plane"},{"key":"B","value":"2","text":"Coronal plane"},{"key":"C","value":"3","text":"Sagittal plane"}]'::jsonb,
                '{"answer":"Transverse plane, Coronal plane, Sagittal plane","matches":["Transverse plane","Coronal plane","Sagittal plane"]}'::jsonb,
                'Excellent! You have correctly matched all the planes.',
                'Oops! None of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes.',
                '{"feedback_cases":{"case1":"Excellent! You have correctly matched all the planes.","case2":"Oops! Some of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes","case3":"Some of the planes are matched correctly. Review the annotated reference to identify the mismatched planes and clearly understand anatomical planes.","case4":"Oops! None of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes."},"feedback_wrong_cases":{"case2":"Oops! Some of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes","case3":"Some of the planes are matched correctly. Review the annotated reference to identify the mismatched planes and clearly understand anatomical planes.","case4":"Oops! None of the planes matched correctly. Your selections are inaccurate, and you need to strengthen your understanding of the anatomical planes."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'MCQ',
                'Identify the view represented by this probe placement.',
                '[{"key":"A","value":"1","text":"Coronal"},{"key":"B","value":"2","text":"Sagittal"},{"key":"C","value":"3","text":"Transverse"}]'::jsonb,
                '{"key":"A","value":"Coronal","answer":"A. Coronal"}'::jsonb,
                'The selected anatomical plane correctly corresponds to the transducer placement and represents the coronal plane.',
                'The selected anatomical plane does not correspond to this transducer placement.',
                '{"feedback_cases":{"case1":"The selected anatomical plane correctly corresponds to the transducer placement and represents the coronal plane.","case2":"The selected anatomical plane does not correspond to this transducer placement."},"feedback_wrong_cases":{"case2":"The selected anatomical plane does not correspond to this transducer placement."}}'::jsonb,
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
