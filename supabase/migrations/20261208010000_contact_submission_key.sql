-- Existing submissions remain valid; new submissions use a client-generated UUID.
ALTER TABLE public.contacts ADD COLUMN submission_key uuid;
ALTER TABLE public.contacts ADD CONSTRAINT contacts_source_submission_key_unique UNIQUE (source, submission_key);
