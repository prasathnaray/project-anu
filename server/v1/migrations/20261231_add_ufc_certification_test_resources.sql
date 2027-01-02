DO $$
DECLARE
    v_certificate_id uuid := '24d9e2c4-42b0-4133-b801-d8cace4600f5';
    v_learning_module_id uuid;
    v_existing_id uuid;
    cert_item record;
BEGIN
    SELECT lm.learning_module_id
    INTO v_learning_module_id
    FROM public.learning_module lm
    WHERE lm.certificate_id = v_certificate_id
      AND (
          lower(trim(coalesce(lm.course_name, ''))) = lower('Certification Test')
          OR lower(trim(coalesce(lm.module_name, ''))) = lower('Certification Test')
          OR lower(trim(coalesce(lm.unit_name, ''))) = lower('Certification Test')
      )
    ORDER BY lm.created_at ASC
    LIMIT 1;

    IF v_learning_module_id IS NULL THEN
        INSERT INTO public.learning_module (
            certificate_id,
            course_name,
            module_name,
            unit_name
        ) VALUES (
            v_certificate_id,
            'Certification Test',
            'Certification Test',
            'Certification Test'
        )
        RETURNING learning_module_id INTO v_learning_module_id;
    END IF;

    FOR cert_item IN
        SELECT *
        FROM jsonb_to_recordset(
            '[
              {"resource_name":"Scanning Room Orientation","resource_type":"Learning Resource","display_order":1},
              {"resource_name":"Challenge 1 - Scan Setup Mission","resource_type":"CHALLENGE","display_order":2},
              {"resource_name":"Challenge 2 - Probe Control Mission","resource_type":"CHALLENGE","display_order":3},
              {"resource_name":"Challenge 3 - Image Optimization Mission","resource_type":"CHALLENGE","display_order":4},
              {"resource_name":"Final Step - Report Review and Patient Communication","resource_type":"Learning Resource","display_order":5},
              {"resource_name":"Certification Summary Dashboard","resource_type":"Test","display_order":6}
            ]'::jsonb
        ) AS item(resource_name text, resource_type text, display_order integer)
    LOOP
        SELECT rd.resource_id
        INTO v_existing_id
        FROM public.resource_data rd
        WHERE rd.learning_module_id = v_learning_module_id
          AND lower(trim(coalesce(rd.resource_name, ''))) = lower(cert_item.resource_name)
        ORDER BY rd.created_at ASC
        LIMIT 1;

        IF v_existing_id IS NOT NULL THEN
            UPDATE public.resource_data
            SET resource_type = cert_item.resource_type,
                resource_topic = 'Certification Test',
                resource_name = cert_item.resource_name,
                display_order = cert_item.display_order,
                is_hidden = false
            WHERE resource_id = v_existing_id;
        ELSE
            INSERT INTO public.resource_data (
                learning_module_id,
                resource_type,
                resource_topic,
                resource_name,
                display_order,
                is_hidden
            ) VALUES (
                v_learning_module_id,
                cert_item.resource_type,
                'Certification Test',
                cert_item.resource_name,
                cert_item.display_order,
                false
            );
        END IF;

        v_existing_id := NULL;
    END LOOP;
END $$;
