
- RLS policies call auth helpers as `(SELECT fn(auth.uid(), ...))` so Postgres evaluates them once per query, not per row.
- Every child-table foreign key used in embedded selects gets an index.
