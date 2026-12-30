CREATE TABLE public.question_counts (
  ip_hash text NOT NULL,
  day date NOT NULL,
  question_count integer NOT NULL DEFAULT 0,
  PRIMARY KEY (ip_hash, day)
);

GRANT ALL ON public.question_counts TO service_role;

ALTER TABLE public.question_counts ENABLE ROW LEVEL SECURITY;

CREATE INDEX question_counts_day_idx ON public.question_counts (day);

-- Counts one question for the address today (Swedish time). Returns true while within the limit.
CREATE FUNCTION public.register_question(p_ip_hash text, p_max integer)
RETURNS boolean
LANGUAGE plpgsql
SET search_path = public
AS $$
DECLARE
  v_today date := (now() AT TIME ZONE 'Europe/Stockholm')::date;
  v_count integer;
BEGIN
  DELETE FROM public.question_counts WHERE day < v_today;

  INSERT INTO public.question_counts (ip_hash, day, question_count)
  VALUES (p_ip_hash, v_today, 1)
  ON CONFLICT (ip_hash, day) DO UPDATE
    SET question_count = public.question_counts.question_count + 1
    WHERE public.question_counts.question_count < p_max
  RETURNING question_count INTO v_count;

  RETURN v_count IS NOT NULL;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.register_question(text, integer) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.register_question(text, integer) TO service_role;