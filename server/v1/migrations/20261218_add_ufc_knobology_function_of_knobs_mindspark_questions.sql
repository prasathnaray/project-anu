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
          AND lower(trim(coalesce(rd.resource_topic, ''))) = 'function of the knobs'
          AND (
            lower(trim(coalesce(rd.resource_name, ''))) IN (
                'mind sparks - quiz',
                'mindsparks - quiz',
                'mind sparks - us machine - quiz'
            )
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
                'Which part of the ultrasound machine displays the ultrasound image?',
                '[{"key":"A","value":"1","text":"Control panel"},{"key":"B","value":"2","text":"Monitor"},{"key":"C","value":"3","text":"Probe holder"},{"key":"D","value":"4","text":"CPU"}]'::jsonb,
                '{"key":"B","value":"Monitor","answer":"B. Monitor"}'::jsonb,
                'Correct! The monitor displays the real-time ultrasound image for interpretation.',
                'Not correct! The monitor is the visual output screen where the ultrasound image appears.',
                '{"feedback_cases":{"case1":"Correct! The monitor displays the real-time ultrasound image for interpretation.","case2":"Not correct! The monitor is the visual output screen where the ultrasound image appears."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                2,
                'MCQ',
                'Which component is used to transmit and receive ultrasound waves?',
                '[{"key":"A","value":"1","text":"Keyboard"},{"key":"B","value":"2","text":"Transducer (Probe)"},{"key":"C","value":"3","text":"Trackball"},{"key":"D","value":"4","text":"Printer"}]'::jsonb,
                '{"key":"B","value":"Transducer (Probe)","answer":"B. Transducer (Probe)"}'::jsonb,
                'Excellent! The transducer (probe) converts electrical energy into sound waves and receives returning echoes.',
                'Incorrect! Only the probe sends and receives ultrasound waves.',
                '{"feedback_cases":{"case1":"Excellent! The transducer (probe) converts electrical energy into sound waves and receives returning echoes.","case2":"Incorrect! Only the probe sends and receives ultrasound waves."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                3,
                'MCQ',
                'Where is the probe connected to the machine?',
                '[{"key":"A","value":"1","text":"Power switch"},{"key":"B","value":"2","text":"USB port"},{"key":"C","value":"3","text":"Probe connector port"},{"key":"D","value":"4","text":"Probe holder"}]'::jsonb,
                '{"key":"C","value":"Probe connector port","answer":"C. Probe connector port"}'::jsonb,
                'Well done! The probe is connected to the probe connector port located on the console.',
                'Not correct! The probe must be attached to the designated probe connector port.',
                '{"feedback_cases":{"case1":"Well done! The probe is connected to the probe connector port located on the console.","case2":"Not correct! The probe must be attached to the designated probe connector port."}}'::jsonb,
                true,
                now()
            ),
            (
                v_res.resource_id,
                1,
                4,
                'MCQ',
                'Which part is used to store the probe safely when not in use?',
                '[{"key":"A","value":"1","text":"Monitor stand"},{"key":"B","value":"2","text":"Probe holder"},{"key":"C","value":"3","text":"CPU"},{"key":"D","value":"4","text":"Probe connector"}]'::jsonb,
                '{"key":"B","value":"Probe holder","answer":"B. Probe holder"}'::jsonb,
                'Correct! The probe holder keeps the transducer secure and prevents damage.',
                'Incorrect! The probe holder is specifically designed to hold the transducer safely.',
                '{"feedback_cases":{"case1":"Correct! The probe holder keeps the transducer secure and prevents damage.","case2":"Incorrect! The probe holder is specifically designed to hold the transducer safely."}}'::jsonb,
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
