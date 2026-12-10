CREATE TABLE IF NOT EXISTS public.ufc_test_scores (
    user_id text NOT NULL,
    resource_id uuid NOT NULL,
    challenge_1_score numeric NOT NULL CHECK (challenge_1_score >= 0),
    challenge_2_score numeric NOT NULL CHECK (challenge_2_score >= 0),
    challenge_3_score numeric NOT NULL CHECK (challenge_3_score >= 0),
    overall_score numeric NOT NULL CHECK (overall_score >= 0),
    updated_at timestamptz NOT NULL DEFAULT now(),
    PRIMARY KEY (user_id, resource_id)
);
