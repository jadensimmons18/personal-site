-- Run this once in the SQL Editor, AFTER signing in on the site with GitHub.
-- It makes that account the owner. Success shows exactly one row.
insert into private.owners (user_id)
select user_id from auth.identities
where provider = 'github' and identity_data ->> 'user_name' = 'jadensimmons18'
returning user_id;
