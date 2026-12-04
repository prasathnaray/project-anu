CREATE TABLE IF NOT EXISTS public.cluster_tutors (
    cluster_id varchar(100) NOT NULL REFERENCES public.clusters(cluster_id) ON DELETE CASCADE,
    tutor_email character varying(255) NOT NULL,
    assigned_at timestamp without time zone NOT NULL DEFAULT now(),
    PRIMARY KEY (cluster_id, tutor_email)
);

CREATE TABLE IF NOT EXISTS public.cluster_volume_transforms (
    cluster_id varchar(100) NOT NULL REFERENCES public.clusters(cluster_id) ON DELETE CASCADE,
    source_volume_id uuid NOT NULL REFERENCES public.volumes(volume_id) ON DELETE CASCADE,
    transformed_volume_id uuid NOT NULL REFERENCES public.volumes(volume_id) ON DELETE CASCADE,
    transformed_by character varying(255) NOT NULL,
    transformed_at timestamp without time zone NOT NULL DEFAULT now(),
    PRIMARY KEY (cluster_id, transformed_volume_id)
);
