$env:SUPABASE_ACCESS_TOKEN='sbp_bf6fbcfec2193e39fb811f5161966c7a60c6d266'

# Deploy the fixed function
npx supabase functions deploy manage-users --project-ref qtzjdfaaaxmimwwdydxc --use-api

# Set the Service Role Key as a secret (renamed to SERVICE_ROLE_KEY)
npx supabase secrets set SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF0empkZmFhYXhtaW13d2R5ZHhjIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NjgwODI2NSwiZXhwIjoyMDkyMzg0MjY1fQ.lZ3YTQQeuHmXxy7qJJD0iP0XcL-6uEw2mPExrpC-1BI --project-ref qtzjdfaaaxmimwwdydxc
